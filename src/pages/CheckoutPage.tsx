import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import { Footer } from '../components/Footer';

const STEPS = [
  '1. Contact',
  '2. Delivery',
  '3. Courier',
  '4. Review',
  '5. Demo Payment',
];

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { bag, subtotal, discountAmount, promoCode, currentUser, placeDemoOrder } = useStore();

  const [step, setStep] = useState(0);
  const [error, setError] = useState('');

  // Step 1: Contact
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('');

  // Step 2: Delivery
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');

  // Step 3: Delivery Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Step 5: Demonstration confirmation checkbox
  const [demoConfirmed, setDemoConfirmed] = useState(false);

  const shippingCost = shippingMethod === 'express' ? 120 : 0;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  if (bag.length === 0) {
    return (
      <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-28 px-6">
        <div className="max-w-xl mx-auto py-20 text-center bg-[#141518] border border-[#23252A] p-8 space-y-4">
          <h1 className="font-editorial text-4xl text-[#F0EBDD]">Your bag is empty.</h1>
          <p className="text-sm text-[#BFC1C3]">
            Add a timepiece before proceeding to the demonstration checkout.
          </p>
          <Link
            to="/collections"
            className="inline-block px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs uppercase tracking-[0.2em]"
          >
            Browse Timepieces
          </Link>
        </div>
      </div>
    );
  }

  const nextStep = () => {
    setError('');
    if (step === 0) {
      if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !phone.trim()) {
        setError('Please complete your full name, valid email, and phone number.');
        return;
      }
    } else if (step === 1) {
      if (!address.trim() || !city.trim() || !stateRegion.trim() || !postalCode.trim() || !country.trim()) {
        setError('Please complete all delivery address fields.');
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoConfirmed) {
      setError('Please acknowledge that this is a demonstration order with no real payment.');
      return;
    }
    setError('');
    placeDemoOrder({
      items: bag,
      subtotal,
      discount: discountAmount,
      promoCode,
      shippingCost,
      shippingMethod,
      total,
      contact: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      delivery: {
        address: address.trim(),
        city: city.trim(),
        state: stateRegion.trim(),
        postalCode: postalCode.trim(),
        country: country.trim(),
      },
    });
    navigate('/order-confirmation');
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-10">
        <div className="border-b border-[#1D1F24] pb-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C6A66B]">
            Demonstration Checkout
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#F0EBDD] mt-1">
            Complete Your Selection
          </h1>
          <p className="text-xs text-[#80694A] mt-2">
            No real payment card numbers are collected and no real financial transaction occurs.
          </p>
        </div>

        {/* Stepper Header */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => idx < step && setStep(idx)}
              disabled={idx > step}
              className={`p-3 border text-left text-xs uppercase tracking-[0.14em] transition-colors ${
                idx === step
                  ? 'border-[#C6A66B] bg-[#141518] text-[#C6A66B]'
                  : idx < step
                  ? 'border-[#27282C] bg-[#141518]/60 text-[#F0EBDD] cursor-pointer'
                  : 'border-[#1D1F24] bg-[#08090B] text-[#666970] cursor-not-allowed'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-[#141518] border border-[#23252A] p-7 sm:p-9 space-y-6">
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="font-editorial text-3xl text-[#F0EBDD]">Contact Information</h2>
                <div>
                  <label htmlFor="chk-name" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-email" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-editorial text-3xl text-[#F0EBDD]">Delivery Information</h2>
                <div>
                  <label htmlFor="chk-addr" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                    Street Address *
                  </label>
                  <input
                    id="chk-addr"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-city" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-state" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      State / Region *
                    </label>
                    <input
                      id="chk-state"
                      type="text"
                      value={stateRegion}
                      onChange={(e) => setStateRegion(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-zip" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      Postal Code *
                    </label>
                    <input
                      id="chk-zip"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-country" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      Country *
                    </label>
                    <input
                      id="chk-country"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-editorial text-3xl text-[#F0EBDD]">Delivery Method</h2>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('standard')}
                    className={`w-full p-5 border text-left flex items-center justify-between cursor-pointer ${
                      shippingMethod === 'standard'
                        ? 'border-[#C6A66B] bg-[#08090B]'
                        : 'border-[#2A2C32] bg-[#08090B]/50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#F0EBDD]">
                        Standard Insured Courier (Demonstration)
                      </p>
                      <p className="text-xs text-[#BFC1C3] mt-1">
                        Illustrative 5–7 business day delivery window
                      </p>
                    </div>
                    <span className="font-mono text-sm text-[#C6A66B]">Complimentary</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    className={`w-full p-5 border text-left flex items-center justify-between cursor-pointer ${
                      shippingMethod === 'express'
                        ? 'border-[#C6A66B] bg-[#08090B]'
                        : 'border-[#2A2C32] bg-[#08090B]/50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#F0EBDD]">
                        Express Armored Courier (Demonstration)
                      </p>
                      <p className="text-xs text-[#BFC1C3] mt-1">
                        Illustrative 2 business day priority dispatch
                      </p>
                    </div>
                    <span className="font-mono text-sm text-[#F0EBDD]">$120</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-editorial text-3xl text-[#F0EBDD]">Order Review</h2>
                <div className="divide-y divide-[#23252A] border-t border-b border-[#23252A]">
                  {bag.map((item) => (
                    <div key={item.key} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-editorial text-xl text-[#F0EBDD]">{item.name}</p>
                        <p className="text-xs text-[#BFC1C3]">
                          Qty {item.quantity} · {item.configuration.caseMaterial.replace('-', ' ')} ·{' '}
                          {item.configuration.dialStyle.replace('-', ' ')}
                        </p>
                      </div>
                      <span className="font-mono text-sm tabular-nums text-[#F0EBDD]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#BFC1C3]">
                  <div className="p-4 bg-[#08090B] border border-[#23252A]">
                    <p className="uppercase tracking-[0.16em] text-[#C6A66B] mb-1">Contact</p>
                    <p>{fullName}</p>
                    <p>{email}</p>
                    <p>{phone}</p>
                  </div>
                  <div className="p-4 bg-[#08090B] border border-[#23252A]">
                    <p className="uppercase tracking-[0.16em] text-[#C6A66B] mb-1">Destination</p>
                    <p>{address}</p>
                    <p>
                      {city}, {stateRegion} {postalCode}
                    </p>
                    <p>{country}</p>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <form id="demo-payment-form" onSubmit={handlePlaceDemoOrder} className="space-y-5">
                <h2 className="font-editorial text-3xl text-[#F0EBDD]">
                  Demonstration Payment Confirmation
                </h2>
                <div className="p-5 bg-[#08090B] border border-[#C6A66B]/60 space-y-3">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                    <ShieldCheck className="w-4 h-4" /> Static Frontend Simulation Only
                  </div>
                  <p className="text-sm text-[#BFC1C3] leading-relaxed">
                    CHRONOS does not accept or process real credit cards or financial transactions.
                    Confirming below generates an illustrative order receipt stored locally in your
                    browser.
                  </p>
                </div>

                <label className="flex items-start gap-3 p-4 bg-[#08090B] border border-[#2A2C32] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={demoConfirmed}
                    onChange={(e) => setDemoConfirmed(e.target.checked)}
                    className="mt-1 accent-[#C6A66B]"
                  />
                  <span className="text-xs text-[#F0EBDD] leading-relaxed">
                    I understand this is a non-transactional demonstration checkout and no real
                    charge or physical shipment will take place.
                  </span>
                </label>
              </form>
            )}

            {error && <p className="text-xs text-[#E5989B]">{error}</p>}

            <div className="pt-4 border-t border-[#23252A] flex items-center justify-between gap-4">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep((s) => s - 1);
                  }}
                  className="px-5 py-3 border border-[#32353D] text-xs uppercase tracking-[0.16em] text-[#BFC1C3] hover:text-[#F0EBDD] cursor-pointer"
                >
                  Back
                </button>
              ) : (
                <Link
                  to="/bag"
                  className="text-xs uppercase tracking-[0.16em] text-[#BFC1C3] hover:text-[#F0EBDD]"
                >
                  ← Return to Bag
                </Link>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors cursor-pointer"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  form="demo-payment-form"
                  className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" /> Confirm Demonstration Order
                </button>
              )}
            </div>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-4 bg-[#141518] border border-[#23252A] p-7 space-y-4">
            <h3 className="font-editorial text-2xl text-[#F0EBDD]">Summary</h3>
            <div className="space-y-2.5 text-sm pt-2 border-t border-[#23252A]">
              <div className="flex justify-between text-[#BFC1C3]">
                <span>Items ({bag.reduce((a, b) => a + b.quantity, 0)})</span>
                <span className="font-mono tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#C6A66B]">
                  <span>Discount ({promoCode})</span>
                  <span className="font-mono tabular-nums">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#BFC1C3]">
                <span>Courier ({shippingMethod})</span>
                <span className="font-mono tabular-nums">
                  {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-[#F0EBDD] text-base font-medium pt-3 border-t border-[#23252A]">
                <span>Total (Illustrative)</span>
                <span className="font-mono tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
};
