import React, { useState } from 'react';
import { Check, Calendar } from 'lucide-react';
import { IMAGES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';
import { Footer } from '../components/Footer';

const ATELIER_SERVICES = [
  {
    title: 'Private Consultations',
    description:
      'One-on-one walkthroughs exploring case proportions, dial architecture, and movement complications in an unhurried setting.',
  },
  {
    title: 'Bespoke Watch Customisation',
    description:
      'Pair brushed titanium, champagne gold, or silver alloys with tailored dial apertures and strap finishes.',
  },
  {
    title: 'Collection Previews',
    description:
      'Examine the NOIR, AUREUS, MERIDIAN, and ATELIER study editions side by side under studio lighting.',
  },
  {
    title: 'Watch Care Guidance',
    description:
      'Practical advice on winding cadence, magnetic field awareness, leather strap preservation, and periodic servicing.',
  },
];

export const AtelierPage: React.FC = () => {
  const { appointments, bookDemoAppointment } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00');
  const [interest, setInterest] = useState('Private Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !date) {
      setError('Please enter your name, a valid email address, and a preferred date.');
      return;
    }
    setError('');
    const created = bookDemoAppointment({
      name: name.trim(),
      email: email.trim(),
      date,
      time,
      interest,
      message: message.trim(),
    });
    setConfirmedId(created.id);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F0EBDD] pt-20">
      <section className="border-b border-[#1D1F24]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A66B]">
              The CHRONOS Atelier
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl text-[#F0EBDD] leading-[1.06]">
              AN EXPERIENCE BEYOND THE TIMEPIECE.
            </h1>
            <p className="text-base sm:text-lg text-[#BFC1C3] leading-relaxed max-w-xl">
              Step inside our digital salon for private consultations, bespoke alloy pairing, and
              mechanical care guidance.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-[#27282C]">
              <ResilientImage
                src={IMAGES.atelier}
                alt="CHRONOS Atelier tourbillon study"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Atelier Pillars */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-16 border-b border-[#1D1F24]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ATELIER_SERVICES.map((srv, idx) => (
            <div key={srv.title} className="bg-[#141518] border border-[#23252A] p-7 space-y-3">
              <p className="font-mono text-xs text-[#C6A66B]">0{idx + 1}</p>
              <h2 className="font-editorial text-2xl text-[#F0EBDD]">{srv.title}</h2>
              <p className="text-sm text-[#BFC1C3] leading-relaxed">{srv.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment Booking Demonstration */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 bg-[#141518] border border-[#23252A] p-7 sm:p-10 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
              Demonstration Appointment Request
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#F0EBDD] mt-1">
              Reserve an Atelier Session
            </h2>
            <p className="text-xs text-[#80694A] mt-2">
              Static Demonstration: Appointments are saved locally in your browser. No request is
              transmitted to a physical boutique or external server.
            </p>
          </div>

          {confirmedId && (
            <div className="p-4 bg-[#08090B] border border-[#C6A66B] text-sm space-y-1">
              <div className="flex items-center gap-2 text-[#C6A66B] text-xs uppercase tracking-[0.18em]">
                <Check className="w-4 h-4" /> Demonstration Appointment Saved Locally
              </div>
              <p className="text-xs text-[#BFC1C3]">
                Reference <span className="font-mono text-[#F0EBDD]">{confirmedId}</span> has been
                stored in your local browser session.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apt-name" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="apt-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                />
              </div>
              <div>
                <label htmlFor="apt-email" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="apt-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="apt-date" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Preferred Date *
                </label>
                <input
                  id="apt-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                />
              </div>
              <div>
                <label htmlFor="apt-time" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Preferred Time
                </label>
                <select
                  id="apt-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                >
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                </select>
              </div>
              <div>
                <label htmlFor="apt-interest" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                  Area of Interest
                </label>
                <select
                  id="apt-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] focus:outline-none focus:border-[#C6A66B]"
                >
                  <option value="Private Consultation">Private Consultation</option>
                  <option value="Watch Customisation">Watch Customisation</option>
                  <option value="Collection Preview">Collection Preview</option>
                  <option value="Watch Care Guidance">Watch Care Guidance</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="apt-message" className="block text-xs uppercase tracking-[0.14em] text-[#BFC1C3] mb-1.5">
                Additional Notes
              </label>
              <textarea
                id="apt-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mention specific models, materials, or questions..."
                className="w-full bg-[#08090B] border border-[#2A2C32] px-3.5 py-2.5 text-sm text-[#F0EBDD] placeholder:text-[#80694A] focus:outline-none focus:border-[#C6A66B]"
              />
            </div>

            {error && <p className="text-xs text-[#E5989B]">{error}</p>}

            <button
              type="submit"
              className="px-7 py-3.5 bg-[#C6A66B] text-[#08090B] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#D5B87E] transition-colors cursor-pointer"
            >
              Save Demonstration Appointment
            </button>
          </form>
        </div>

        {/* Locally Stored Appointments List */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#141518] border border-[#23252A] p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
              <Calendar className="w-4 h-4" />
              <span>Your Local Appointments ({appointments.length})</span>
            </div>
            {appointments.length === 0 ? (
              <p className="text-sm text-[#BFC1C3]">
                No demonstration appointments saved yet. Submit the form to store a local booking.
              </p>
            ) : (
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <div key={apt.id} className="p-4 bg-[#08090B] border border-[#23252A] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#F0EBDD] font-medium">{apt.interest}</span>
                      <span className="font-mono text-xs text-[#C6A66B]">{apt.date}</span>
                    </div>
                    <p className="text-xs text-[#BFC1C3]">
                      {apt.name} · {apt.time} · {apt.email}
                    </p>
                    {apt.message && (
                      <p className="text-xs text-[#80694A] pt-1">{apt.message}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
