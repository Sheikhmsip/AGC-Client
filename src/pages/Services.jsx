import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import SectionEyebrow from '../components/common/SectionEyebrow.jsx';
import BoardingPassCard from '../components/common/BoardingPassCard.jsx';
import Button from '../components/common/Button.jsx';
import { services } from '../data/services.js';
import { faqs } from '../data/faqs.js';

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-navy/10 py-5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between text-left gap-4"
      >
        <span className="font-display text-lg text-navy">{faq.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary-dark shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <p className="text-sm text-ink/70 mt-3 leading-relaxed max-w-2xl">{faq.answer}</p>}
    </div>
  );
}

export default function Services() {
  return (
    <>
      <section className="bg-navy text-paper">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-5">
            Full Service List
          </p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-5">
            Five visa categories, each with a fixed process
          </h1>
          <p className="text-paper/70 max-w-xl">
            Every service below includes document preparation, filing, and follow-up until a
            decision is reached. No hidden steps, no surprise fees mid-application.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
          {services.map((service) => (
            <BoardingPassCard key={service.id} service={service} expanded />
          ))}
        </div>
      </section>

      <section className="bg-navy-soft/5 border-t border-navy/5">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <SectionEyebrow tone="light">Common Questions</SectionEyebrow>
          <h2 className="font-display text-3xl text-navy mb-8">Before you apply</h2>
          <div>
            {faqs.map((faq) => (
              <FaqItem key={faq.question} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary">
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy mb-2">
              Not sure which visa applies to you?
            </h2>
            <p className="text-navy/70 max-w-md">
              Bring your situation to a free consultation and we\u2019ll point you to the right one.
            </p>
          </div>
          <Button
            to="/contact"
            variant="outlineNavy"
            className="bg-navy text-paper border-navy hover:bg-navy-soft shrink-0"
          >
            Book Free Consultation
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </>
  );
}
