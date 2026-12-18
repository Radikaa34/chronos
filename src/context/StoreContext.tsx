import React, { createContext, useContext, useEffect, useState } from 'react';
import { WatchConfiguration } from '../three/types';
import { IMAGES } from '../data/products';

export interface BagItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  collectionLabel: string;
  price: number;
  quantity: number;
  image: string;
  configuration: WatchConfiguration;
  customLabel?: string;
}

export interface SavedCustomization {
  id: string;
  name: string;
  createdAt: string;
  price: number;
  configuration: WatchConfiguration;
}

export interface DemoOrder {
  orderNumber: string;
  createdAt: string;
  items: BagItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shippingCost: number;
  shippingMethod: 'standard' | 'express';
  total: number;
  contact: {
    fullName: string;
    email: string;
    phone: string;
  };
  delivery: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  estimatedDelivery: string;
}

export interface DemoAppointment {
  id: string;
  name: string;
  email: string;
  date: string;
  time: string;
  interest: string;
  message: string;
  createdAt: string;
}

export interface DemoUserAccount {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export async function hashPasswordSha256(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(`chronos-demo-salt:${password}`);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic non-plaintext digest if subtle unavailable
  let h = 2166136261;
  for (let i = 0; i < password.length; i++) {
    h ^= password.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return `demo_${(h >>> 0).toString(16)}`;
}

const PROMO_RATES: Record<string, number> = {
  CHRONOS10: 0.10,
  FIRSTTIME: 0.05,
};

interface StoreContextValue {
  bag: BagItem[];
  bagCount: number;
  subtotal: number;
  promoCode: string | null;
  discountRate: number;
  discountAmount: number;
  isBagDrawerOpen: boolean;
  setBagDrawerOpen: (open: boolean) => void;
  addToBag: (item: Omit<BagItem, 'key'>) => void;
  removeFromBag: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearBag: () => void;
  applyPromoCode: (code: string) => { valid: boolean; message: string };
  clearPromoCode: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  savedCustomizations: SavedCustomization[];
  saveCustomization: (name: string, config: WatchConfiguration, price: number) => SavedCustomization;
  deleteCustomization: (id: string) => void;

  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;

  currentUser: Omit<DemoUserAccount, 'passwordHash'> | null;
  registerDemoAccount: (fullName: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signInDemoAccount: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signOutDemoAccount: () => void;

  orders: DemoOrder[];
  lastOrder: DemoOrder | null;
  placeDemoOrder: (orderData: Omit<DemoOrder, 'orderNumber' | 'createdAt' | 'estimatedDelivery'>) => DemoOrder;

  appointments: DemoAppointment[];
  bookDemoAppointment: (appt: Omit<DemoAppointment, 'id' | 'createdAt'>) => DemoAppointment;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function makeItemKey(productId: string, config: WatchConfiguration): string {
  return `${productId}__${config.caseMaterial}_${config.dialStyle}_${config.strapStyle}_${config.finish}`;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bag, setBag] = useState<BagItem[]>(() => readStorage('chronos_bag', []));
  const [promoCode, setPromoCode] = useState<string | null>(() => readStorage('chronos_promo', null));
  const [isBagDrawerOpen, setBagDrawerOpen] = useState(false);

  const [wishlist, setWishlist] = useState<string[]>(() => readStorage('chronos_wishlist', []));
  const [savedCustomizations, setSavedCustomizations] = useState<SavedCustomization[]>(() =>
    readStorage('chronos_customizations', [])
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    readStorage('chronos_recent_searches', [])
  );
  const [users, setUsers] = useState<DemoUserAccount[]>(() =>
    readStorage('chronos_demo_users', [])
  );
  const [currentUser, setCurrentUser] = useState<Omit<DemoUserAccount, 'passwordHash'> | null>(() =>
    readStorage('chronos_demo_session', null)
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() => readStorage('chronos_demo_orders', []));
  const [appointments, setAppointments] = useState<DemoAppointment[]>(() =>
    readStorage('chronos_demo_appointments', [])
  );

  useEffect(() => writeStorage('chronos_bag', bag), [bag]);
  useEffect(() => writeStorage('chronos_promo', promoCode), [promoCode]);
  useEffect(() => writeStorage('chronos_wishlist', wishlist), [wishlist]);
  useEffect(() => writeStorage('chronos_customizations', savedCustomizations), [savedCustomizations]);
  useEffect(() => writeStorage('chronos_recent_searches', recentSearches), [recentSearches]);
  useEffect(() => writeStorage('chronos_demo_users', users), [users]);
  useEffect(() => writeStorage('chronos_demo_session', currentUser), [currentUser]);
  useEffect(() => writeStorage('chronos_demo_orders', orders), [orders]);
  useEffect(() => writeStorage('chronos_demo_appointments', appointments), [appointments]);

  const bagCount = bag.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = bag.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountRate = promoCode ? PROMO_RATES[promoCode] ?? 0 : 0;
  const discountAmount = Math.round(subtotal * discountRate);

  const addToBag = (item: Omit<BagItem, 'key'>) => {
    const key = makeItemKey(item.productId, item.configuration);
    setBag((prev) => {
      const existing = prev.find((p) => p.key === key);
      if (existing) {
        return prev.map((p) =>
          p.key === key ? { ...p, quantity: p.quantity + item.quantity } : p
        );
      }
      return [...prev, { ...item, key, image: item.image || IMAGES.noir }];
    });
    setBagDrawerOpen(true);
  };

  const removeFromBag = (key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBag(key);
      return;
    }
    setBag((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const clearBag = () => {
    setBag([]);
    setPromoCode(null);
  };

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { valid: false, message: 'Please enter a demonstration promo code.' };
    }
    if (PROMO_RATES[normalized]) {
      setPromoCode(normalized);
      const pct = Math.round(PROMO_RATES[normalized] * 100);
      return { valid: true, message: `${normalized} applied (${pct}% demonstration savings).` };
    }
    return {
      valid: false,
      message: 'Unrecognized code. Try CHRONOS10 (10%) or FIRSTTIME (5%).',
    };
  };

  const clearPromoCode = () => setPromoCode(null);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const saveCustomization = (
    name: string,
    configuration: WatchConfiguration,
    price: number
  ): SavedCustomization => {
    const entry: SavedCustomization = {
      id: `cust_${Date.now()}`,
      name: name.trim() || 'Bespoke CHRONOS Commission',
      createdAt: new Date().toISOString(),
      price,
      configuration,
    };
    setSavedCustomizations((prev) => [entry, ...prev]);
    return entry;
  };

  const deleteCustomization = (id: string) => {
    setSavedCustomizations((prev) => prev.filter((c) => c.id !== id));
  };

  const addRecentSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  const clearRecentSearches = () => setRecentSearches([]);

  const registerDemoAccount = async (
    fullName: string,
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!fullName.trim() || !normalizedEmail || password.length < 6) {
      return { ok: false, error: 'Enter your name, valid email, and a password of at least 6 characters.' };
    }
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'A demonstration profile with this email already exists.' };
    }
    const passwordHash = await hashPasswordSha256(password);
    const newUser: DemoUserAccount = {
      id: `usr_${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser({
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      createdAt: newUser.createdAt,
    });
    return { ok: true };
  };

  const signInDemoAccount = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email === normalizedEmail);
    if (!user) {
      return { ok: false, error: 'No demonstration account found for this email.' };
    }
    const passwordHash = await hashPasswordSha256(password);
    if (user.passwordHash !== passwordHash) {
      return { ok: false, error: 'Incorrect demonstration password.' };
    }
    setCurrentUser({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      createdAt: user.createdAt,
    });
    return { ok: true };
  };

  const signOutDemoAccount = () => setCurrentUser(null);

  const placeDemoOrder = (
    orderData: Omit<DemoOrder, 'orderNumber' | 'createdAt' | 'estimatedDelivery'>
  ): DemoOrder => {
    const orderNumber = `CHR-${Math.floor(100000 + Math.random() * 900000)}`;
    const etaDays = orderData.shippingMethod === 'express' ? 2 : 6;
    const etaDate = new Date(Date.now() + etaDays * 86400000).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const order: DemoOrder = {
      ...orderData,
      orderNumber,
      createdAt: new Date().toISOString(),
      estimatedDelivery: `${etaDate} (Illustrative Estimate)`,
    };
    setOrders((prev) => [order, ...prev]);
    clearBag();
    return order;
  };

  const bookDemoAppointment = (
    appt: Omit<DemoAppointment, 'id' | 'createdAt'>
  ): DemoAppointment => {
    const created: DemoAppointment = {
      ...appt,
      id: `apt_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [created, ...prev]);
    return created;
  };

  return (
    <StoreContext.Provider
      value={{
        bag,
        bagCount,
        subtotal,
        promoCode,
        discountRate,
        discountAmount,
        isBagDrawerOpen,
        setBagDrawerOpen,
        addToBag,
        removeFromBag,
        updateQuantity,
        clearBag,
        applyPromoCode,
        clearPromoCode,
        wishlist,
        toggleWishlist,
        isWishlisted,
        savedCustomizations,
        saveCustomization,
        deleteCustomization,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        currentUser,
        registerDemoAccount,
        signInDemoAccount,
        signOutDemoAccount,
        orders,
        lastOrder: orders[0] ?? null,
        placeDemoOrder,
        appointments,
        bookDemoAppointment,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
