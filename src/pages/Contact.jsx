import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import SectionEyebrow from '../components/common/SectionEyebrow.jsx';
import Button from '../components/common/Button.jsx';
import { services } from '../data/services.js';

const initialForm = { name: '', email: '', phone: '', service: services[0].title, message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend yet — this just mocks a successful submission.
    // Swap for: await fetch('/api/consultations', { method: 'POST', body: JSON.stringify(form) })
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-navy text-paper">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-5">
            Book a Consultation
          </p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-5">
            Tell us where you are headed
          </h1>
          <p className="text-paper/70 max-w-xl">
            One form, one reply within one business day. No obligation, no fee for the first
            consultation.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1.2fr_1fr] gap-12">
        {/* FORM */}
        <div>
          {submitted ? (
            <div className="rounded-2xl border border-navy/10 p-8 flex flex-col items-start gap-4">
              <CheckCircle2 className="w-10 h-10 text-primary-dark" />
              <h2 className="font-display text-2xl text-navy">Request received</h2>
              <p className="text-ink/70 max-w-sm">
                A consultant will reach out to {form.email || 'your email'} within one business
                day to schedule your consultation for {form.service}.
              </p>
              <Button variant="outlineNavy" onClick={() => setSubmitted(false)}>
                Send another request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-navy mb-2" htmlFor="name">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-navy/20 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    placeholder="Farhana Rahman"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-2" htmlFor="phone">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-navy/20 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    placeholder="+880 1XXX-XXXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy mb-2" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-navy/20 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy mb-2" htmlFor="service">
                  Which service fits best?
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-navy/20 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy mb-2" htmlFor="message">
                  Tell us about your plan
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-navy/20 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="Destination, intended timeline, current status of your application..."
                />
              </div>

              <Button type="submit" variant="primary" className="w-full sm:w-auto">
                Request consultation
              </Button>
            </form>
          )}
        </div>

        {/* INFO PAGE - styled like a passport data page */}
        <div className="rounded-2xl bg-navy text-paper p-8 h-fit">
          <SectionEyebrow>Office Details</SectionEyebrow>
          <div className="space-y-6 font-mono text-sm">
            <div className="flex gap-4">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-paper/50 text-[10px] uppercase tracking-widest mb-1">
                  Address
                </p>
                <p>609,Lift-5,Wast World Shopping City,Zindabazar,Sylhet,Bangladesh</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-paper/50 text-[10px] uppercase tracking-widest mb-1">Phone</p>
                <p>+880 1623-597488</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-paper/50 text-[10px] uppercase tracking-widest mb-1">Email</p>
                <p>advanceglobalconsultancy@gmail.com</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-paper/50 text-[10px] uppercase tracking-widest mb-1">Hours</p>
                <p>Sat–Thu, 11:00–18:30</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
