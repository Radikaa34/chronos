import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

export const BagPage: React.FC = () => {
  const {
    bag,
    subtotal,
    promoCode,
    discountAmount,
    updateQuantity,
    removeFromBag,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ valid: boolean; message: string } | null>(
    null
  );

  const shippingEstimate = bag.length === 0 ? 0 : 0; // Complimentary standard demo courier
  const total = Math.max(0, subtotal - discountAmount + shippingEstimate);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.valid) setCodeInput('');
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-10">
        <div className="border-b border-[#1D1F24] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
              CHRONOS Selection
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#F0EBDD] mt-1">
              Shopping Bag
            </h1>
          </div>
          <Link
            to="/collections"
            className="text-xs uppercase tracking-[0.18em] text-[#C6A66B] hover:text-[#F0EBDD]"
          >
            Continue Shopping →
          </Link>
        </div>

        {bag.length === 0 ? (
          <div className="py-20 text-center bg-[#141518] border border-[#23252A] space-y-4">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">
              Your shopping bag is empty.
            </h2>
            <p className="text-sm text-[#BFC1C3] max-w-md mx-auto">
              Select a signature timepiece from our collections or configure a bespoke model in 3D.
            </p>
            <div className="flex justify-center gap-4 pt-2">
              <Link
                to="/collections"
                className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em]"
              >
                Explore Collections
              </Link>
              <Link
                to="/customize"
                className="px-7 py-3.5 border border-[#32353D] text-xs uppercase tracking-[0.2em] text-[#F0EBDD]"
              >
                Open Customizer
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Items List */}
            <div className="lg:col-span-8 space-y-5">
              {bag.map((item) => (
                <div
                  key={item.key}
                  className="bg-[#141518] border border-[#23252A] p-5 sm:p-6 flex flex-col sm:flex-row gap-6"
                >
                  <div className="w-full sm:w-36 aspect-[4/3] bg-[#08090B] border border-[#23252A] shrink-0 overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                          {item.collectionLabel}
                        </p>
                        <h2 className="font-editorial text-2xl text-[#F0EBDD] mt-0.5">
                          <Link to={`/watches/${item.slug}`} className="hover:text-[#C6A66B]">
                            {item.name}
                          </Link>
                        </h2>
                        <p className="text-xs text-[#BFC1C3] mt-1.5 capitalize">
                          Case: {item.configuration.caseMaterial.replace('-', ' ')} · Dial:{' '}
                          {item.configuration.dialStyle.replace('-', ' ')} · Strap:{' '}
                          {item.configuration.strapStyle.replace('-', ' ')} · Finish:{' '}
                          {item.configuration.finish}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromBag(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#80694A] hover:text-[#F0EBDD] p-2 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#23252A]">
                      <div className="inline-flex items-center border border-[#2A2C32] bg-[#08090B]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-mono tabular-nums text-[#F0EBDD]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-lg tabular-nums text-[#F0EBDD]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4 bg-[#141518] border border-[#23252A] p-7 space-y-6">
              <h2 className="font-editorial text-2xl text-[#F0EBDD]">Order Summary</h2>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2.5">
                <label
                  htmlFor="promo-code"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3]"
                >
                  Promo Code (CHRONOS10 or FIRSTTIME)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 border border-[#C6A66B] text-xs uppercase tracking-[0.14em] text-[#C6A66B] hover:bg-[#C6A66B] hover:text-[#08090B] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`text-xs ${
                      promoFeedback.valid ? 'text-[#C6A66B]' : 'text-[#E5989B]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
                {promoCode && (
                  <div className="flex items-center justify-between text-xs text-[#C6A66B] pt-1">
                    <span>Active Code: {promoCode}</span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="underline text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-3 pt-4 border-t border-[#23252A] text-sm">
                <div className="flex justify-between text-[#BFC1C3]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#C6A66B]">
                  <span>Discount</span>
                  <span className="font-mono tabular-nums">-{formatPrice(discountAmount)}</span>
                </div>
                <div className="flex justify-between text-[#BFC1C3]">
                  <span>Standard Courier (Demo)</span>
                  <span className="font-mono tabular-nums">Complimentary</span>
                </div>
                <div className="flex justify-between text-[#F0EBDD] text-base font-medium pt-3 border-t border-[#23252A]">
                  <span>Estimated Total</span>
                  <span className="font-mono tabular-nums">{formatPrice(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full py-4 bg-[#C6A66B] text-[#08090B] text-center text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
              >
                Proceed to Checkout
              </Link>

              <p className="text-[11px] text-[#80694A] leading-relaxed">
                Persisted locally in your browser. Checkout is a demonstration workflow and does not
                process real payments.
              </p>
            </aside>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
