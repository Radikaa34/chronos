import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WATCH_PRODUCTS, formatPrice } from '../data/products';
import { Footer } from '../components/Footer';

export const AccountPage: React.FC = () => {
  const {
    currentUser,
    registerDemoAccount,
    signInDemoAccount,
    signOutDemoAccount,
    orders,
    wishlist,
    savedCustomizations,
    deleteCustomization,
  } = useStore();

  const [authTab, setAuthTab] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const wishlistedProducts = WATCH_PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (authTab === 'register') {
      const res = await registerDemoAccount(fullName, email, password);
      if (!res.ok) setAuthError(res.error || 'Registration failed.');
    } else {
      const res = await signInDemoAccount(email, password);
      if (!res.ok) setAuthError(res.error || 'Sign-in failed.');
    }
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-10">
        <div className="border-b border-[#1D1F24] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
              Local Client Portal (Demonstration)
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#F0EBDD] mt-1">
              {currentUser ? `Welcome, ${currentUser.fullName}` : 'Client Account'}
            </h1>
            <p className="text-xs text-[#80694A] mt-2">
              Static Browser Demonstration: Account data is stored locally in your browser with
              SHA-256 password hashing (never stored in plain text). This is not production server
              authentication.
            </p>
          </div>
          {currentUser && (
            <button
              type="button"
              onClick={signOutDemoAccount}
              className="px-5 py-2.5 border border-[#32353D] text-xs uppercase tracking-[0.16em] text-[#BFC1C3] hover:text-[#F0EBDD] hover:border-[#C6A66B] inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          )}
        </div>

        {!currentUser ? (
          <div className="max-w-lg mx-auto bg-[#141518] border border-[#23252A] p-7 sm:p-9 space-y-6">
            <div className="grid grid-cols-2 border border-[#27282C]">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signin');
                  setAuthError('');
                }}
                className={`py-3 text-xs uppercase tracking-[0.16em] cursor-pointer ${
                  authTab === 'signin'
                    ? 'bg-[#C6A66B] text-[#08090B] font-medium'
                    : 'bg-[#08090B] text-[#BFC1C3]'
                }`}
              >
                Sign In (Demo)
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  setAuthError('');
                }}
                className={`py-3 text-xs uppercase tracking-[0.16em] cursor-pointer ${
                  authTab === 'register'
                    ? 'bg-[#C6A66B] text-[#08090B] font-medium'
                    : 'bg-[#08090B] text-[#BFC1C3]'
                }`}
              >
                Register (Demo)
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authTab === 'register' && (
                <div>
                  <label htmlFor="acc-name" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="acc-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="acc-email" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Email Address
                </label>
                <input
                  id="acc-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              <div>
                <label htmlFor="acc-pass" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Password (Hashed Locally · Demo Only)
                </label>
                <input
                  id="acc-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              {authError && <p className="text-xs text-[#E5989B]">{authError}</p>}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors cursor-pointer"
              >
                {authTab === 'register' ? 'Create Demonstration Profile' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-4 bg-[#141518] border border-[#23252A] p-7 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">Profile</p>
              <h2 className="font-editorial text-2xl text-[#F0EBDD]">{currentUser.fullName}</h2>
              <p className="text-sm text-[#BFC1C3]">{currentUser.email}</p>
              <p className="text-xs text-[#80694A] pt-2 border-t border-[#23252A]">
                Demo Member since{' '}
                {new Date(currentUser.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>

            {/* Order History */}
            <div className="lg:col-span-8 bg-[#141518] border border-[#23252A] p-7 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
                Demonstration Order History ({orders.length})
              </p>
              {orders.length === 0 ? (
                <p className="text-sm text-[#BFC1C3]">
                  No demonstration orders recorded yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.orderNumber}
                      className="p-4 bg-[#08090B] border border-[#23252A] flex flex-wrap items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-mono text-sm text-[#C6A66B]">{ord.orderNumber}</p>
                        <p className="text-xs text-[#BFC1C3] mt-0.5">
                          {ord.items.map((i) => `${i.name} (×${i.quantity})`).join(', ')}
                        </p>
                      </div>
                      <span className="font-mono text-sm tabular-nums text-[#F0EBDD]">
                        {formatPrice(ord.total)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Saved Customizations & Saved Wishlist (always visible for local convenience) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <div className="bg-[#141518] border border-[#23252A] p-7 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
                Saved Customisations ({savedCustomizations.length})
              </p>
              <Link to="/customize" className="text-xs text-[#F0EBDD] underline">
                Open Studio
              </Link>
            </div>
            {savedCustomizations.length === 0 ? (
              <p className="text-sm text-[#BFC1C3]">
                No custom timepiece configurations saved yet.
              </p>
            ) : (
              <div className="space-y-3">
                {savedCustomizations.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 bg-[#08090B] border border-[#23252A] flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-editorial text-xl text-[#F0EBDD]">{c.name}</p>
                      <p className="text-xs text-[#BFC1C3] capitalize mt-0.5">
                        {c.configuration.caseMaterial.replace('-', ' ')} ·{' '}
                        {c.configuration.dialStyle.replace('-', ' ')} ·{' '}
                        {c.configuration.strapStyle.replace('-', ' ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm tabular-nums text-[#C6A66B]">
                        {formatPrice(c.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteCustomization(c.id)}
                        aria-label="Delete saved configuration"
                        className="text-[#80694A] hover:text-[#F0EBDD] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#141518] border border-[#23252A] p-7 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
                Saved Wishlist ({wishlistedProducts.length})
              </p>
              <Link to="/wishlist" className="text-xs text-[#F0EBDD] underline">
                Manage Wishlist
              </Link>
            </div>
            {wishlistedProducts.length === 0 ? (
              <p className="text-sm text-[#BFC1C3]">Your wishlist is currently empty.</p>
            ) : (
              <div className="space-y-3">
                {wishlistedProducts.map((w) => (
                  <Link
                    key={w.id}
                    to={`/watches/${w.slug}`}
                    className="block p-4 bg-[#08090B] border border-[#23252A] hover:border-[#C6A66B] flex items-center justify-between"
                  >
                    <span className="font-editorial text-xl text-[#F0EBDD]">{w.name}</span>
                    <span className="font-mono text-sm tabular-nums text-[#C6A66B]">
                      {formatPrice(w.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
