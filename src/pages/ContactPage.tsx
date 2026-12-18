import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { Footer } from '../components/Footer';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('General Enquiries');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-14 space-y-12">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">Concierge</p>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#F0EBDD]">
            WE WOULD LOVE TO HEAR FROM YOU.
          </h1>
          <p className="text-base text-[#BFC1C3] leading-relaxed">
            Whether your enquiry relates to a study calibre, bespoke materials, or watch care,
            explore our demonstration contact salon below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            {[
              {
                title: 'General Enquiries',
                detail: 'Brand information, exhibition previews, and press demonstration requests.',
                email: 'concierge@chronos-demo.example',
              },
              {
                title: 'Product Enquiries',
                detail: 'Case proportions, bespoke alloy pairing, and calibre demonstrations.',
                email: 'atelier@chronos-demo.example',
              },
              {
                title: 'Watch Care Enquiries',
                detail: 'Mechanical winding cadence, leather care, and servicing intervals.',
                email: 'care@chronos-demo.example',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#141518] border border-[#23252A] p-6 space-y-2">
                <h2 className="font-editorial text-2xl text-[#F0EBDD]">{item.title}</h2>
                <p className="text-sm text-[#BFC1C3]">{item.detail}</p>
                <p className="text-xs font-mono text-[#C6A66B] inline-flex items-center gap-2 pt-1">
                  <Mail className="w-3.5 h-3.5" /> {item.email}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 bg-[#141518] border border-[#23252A] p-7 sm:p-9 space-y-6">
            <h2 className="font-editorial text-3xl text-[#F0EBDD]">Send a Message</h2>

            {sent ? (
              <div className="p-6 bg-[#08090B] border border-[#C6A66B] space-y-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                  <Check className="w-4 h-4" /> Demonstration Message Validated
                </div>
                <p className="text-sm text-[#BFC1C3]">
                  Thank you, {name}. Because CHRONOS is a static frontend demonstration, no real
                  message was transmitted to an external mail server.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="text-xs uppercase tracking-[0.16em] text-[#C6A66B] underline pt-2 cursor-pointer"
                >
                  Compose Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cnt-name" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cnt-type" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    id="cnt-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                  >
                    <option value="General Enquiries">General Enquiries</option>
                    <option value="Product Enquiries">Product Enquiries</option>
                    <option value="Watch Care Enquiries">Watch Care Enquiries</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cnt-msg" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="cnt-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>

                {error && <p className="text-xs text-[#E5989B]">{error}</p>}

                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
                <p className="text-[11px] text-[#80694A]">
                  Static demonstration disclosure: No real message is transmitted from this site.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
