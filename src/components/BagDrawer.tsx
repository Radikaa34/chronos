import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import { ResilientImage } from './ResilientImage';

export const BagDrawer: React.FC = () => {
  const {
    bag,
    subtotal,
    discountAmount,
    promoCode,
    isBagDrawerOpen,
    setBagDrawerOpen,
    updateQuantity,
    removeFromBag,
  } = useStore();

  if (!isBagDrawerOpen) return null;

  const estimatedTotal = Math.max(0, subtotal - discountAmount);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
    >
      <div
        className="fixed inset-0 bg-black/75"
        onClick={() => setBagDrawerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#141518] border-l border-[#27282C] h-full flex flex-col">
        <div className="px-6 py-5 border-b border-[#27282C] flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
              Selection
            </p>
            <h2 className="font-editorial text-2xl text-[#F0EBDD]">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBagDrawerOpen(false)}
            aria-label="Close bag drawer"
            className="w-10 h-10 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {bag.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-editorial text-2xl text-[#F0EBDD]">
                Your bag is currently empty.
              </p>
              <p className="text-sm text-[#BFC1C3] max-w-xs mx-auto">
                Explore the CHRONOS mechanical collection or commission a bespoke configuration.
              </p>
              <Link
                to="/collections"
                onClick={() => setBagDrawerOpen(false)}
                className="inline-block mt-2 px-6 py-3 border border-[#C6A66B] text-[#C6A66B] text-xs uppercase tracking-[0.18em] hover:bg-[#C6A66B] hover:text-[#08090B] transition-colors"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            bag.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 pb-5 border-b border-[#23252A]"
              >
                <div className="w-20 h-20 bg-[#08090B] border border-[#23252A] shrink-0 overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A66B]">
                        {item.collectionLabel}
                      </p>
                      <Link
                        to={`/watches/${item.slug}`}
                        onClick={() => setBagDrawerOpen(false)}
                        className="font-editorial text-lg text-[#F0EBDD] hover:text-[#C6A66B] transition-colors"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromBag(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#80694A] hover:text-[#F0EBDD] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <p className="text-xs text-[#BFC1C3] mt-1 capitalize">
                    {item.configuration.caseMaterial.replace('-', ' ')} ·{' '}
                    {item.configuration.dialStyle.replace('-', ' ')} ·{' '}
                    {item.configuration.strapStyle.replace('-', ' ')}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#2A2C32] bg-[#08090B]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-mono tabular-nums text-[#F0EBDD]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-mono tabular-nums text-[#F0EBDD]">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {bag.length > 0 && (
          <div className="p-6 border-t border-[#27282C] bg-[#08090B] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#BFC1C3]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#C6A66B]">
                  <span>Promo ({promoCode})</span>
                  <span className="font-mono tabular-nums">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#F0EBDD] pt-2 border-t border-[#23252A] font-medium">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums">{formatPrice(estimatedTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/bag"
                onClick={() => setBagDrawerOpen(false)}
                className="py-3 px-4 border border-[#32353D] text-center text-xs uppercase tracking-[0.16em] text-[#F0EBDD] hover:border-[#C6A66B] transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => setBagDrawerOpen(false)}
                className="py-3 px-4 bg-[#C6A66B] text-center text-xs uppercase tracking-[0.16em] text-[#08090B] font-medium hover:bg-[#D4B77E] transition-colors"
              >
                Checkout
              </Link>
            </div>
            <p className="text-[11px] text-[#80694A] text-center">
              Demonstration storefront · Prices and orders are illustrative.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
