import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import { Footer } from '../components/Footer';

export const OrderConfirmationPage: React.FC = () => {
  const { lastOrder } = useStore();

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-24">
      <div className="max-w-3xl mx-auto px-6 py-14 space-y-8">
        <div className="text-center space-y-4">
          <CheckCircle2 className="w-10 h-10 text-[#C6A66B] mx-auto" strokeWidth={1.5} />
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
            Demonstration Order Confirmed
          </p>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
            TIME WELL CHOSEN.
          </h1>
          <p className="text-sm text-[#BFC1C3] max-w-lg mx-auto">
            This is a static frontend demonstration order saved locally in your browser. No real
            payment was processed and no physical shipment will be dispatched.
          </p>
        </div>

        {lastOrder ? (
          <div className="bg-[#141518] border border-[#23252A] p-7 sm:p-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#23252A]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                  Demonstration Order Number
                </p>
                <p className="font-mono text-2xl text-[#F0EBDD] mt-1">{lastOrder.orderNumber}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#BFC1C3]">
                  Illustrative Delivery Window
                </p>
                <p className="text-sm text-[#F0EBDD] mt-1">{lastOrder.estimatedDelivery}</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C6A66B]">Items Ordered</p>
              {lastOrder.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-2 border-b border-[#1D1F24] text-sm"
                >
                  <div>
                    <p className="font-editorial text-xl text-[#F0EBDD]">{item.name}</p>
                    <p className="text-xs text-[#BFC1C3]">
                      Qty {item.quantity} · {item.configuration.caseMaterial.replace('-', ' ')} ·{' '}
                      {item.configuration.dialStyle.replace('-', ' ')}
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-[#F0EBDD]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-xs text-[#BFC1C3]">
              <div className="p-4 bg-[#08090B] border border-[#23252A] space-y-1">
                <p className="uppercase tracking-[0.16em] text-[#C6A66B] mb-1.5">
                  Delivery Information
                </p>
                <p className="text-[#F0EBDD]">{lastOrder.contact.fullName}</p>
                <p>{lastOrder.delivery.address}</p>
                <p>
                  {lastOrder.delivery.city}, {lastOrder.delivery.state} {lastOrder.delivery.postalCode}
                </p>
                <p>{lastOrder.delivery.country}</p>
              </div>
              <div className="p-4 bg-[#08090B] border border-[#23252A] space-y-1.5">
                <p className="uppercase tracking-[0.16em] text-[#C6A66B] mb-1.5">Order Summary</p>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatPrice(lastOrder.subtotal)}</span>
                </div>
                {lastOrder.discount > 0 && (
                  <div className="flex justify-between text-[#C6A66B]">
                    <span>Discount</span>
                    <span className="font-mono tabular-nums">-{formatPrice(lastOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping ({lastOrder.shippingMethod})</span>
                  <span className="font-mono tabular-nums">
                    {lastOrder.shippingCost === 0
                      ? 'Complimentary'
                      : formatPrice(lastOrder.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-[#F0EBDD] font-medium pt-2 border-t border-[#23252A]">
                  <span>Total (Demo)</span>
                  <span className="font-mono tabular-nums">{formatPrice(lastOrder.total)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#141518] border border-[#23252A] p-8 text-center text-sm text-[#BFC1C3]">
            No recent demonstration order found in this session.
          </div>
        )}

        <div className="text-center pt-2">
          <Link
            to="/collections"
            className="inline-block px-8 py-4 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors"
          >
            Continue Exploring
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};
