import { ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import StatTicker from '../components/common/StatTicker.jsx';
import { destinations } from '../data/countries.js';
import { stats } from '../data/stats.js';
import StampBadge from '../components/common/StampBadge.jsx';


export default function Home() {
  return (
    <>
      {/* HERO — the open passport spread */}
      <section className="bg-navy text-paper">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Left page: copy */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-5">
              Uncover Your Path To Going Abrod
            </p>
            <h1 className="font-display text-4xl md:text-5xl leading-[1.1] mb-6">
              Your visa, approved.
              <br />
              Your future, stamped.
            </h1>
            <p className="text-paper/70 text-base leading-relaxed max-w-md mb-8">
              Wayfarer handles the paperwork, deadlines, and embassy requirements behind student,
              work, and visit visas — so the only thing you have to plan is the trip.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button to="/contact" variant="primary">
                Book Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/services" variant="outline">
                View Services
              </Button>
            </div>
          </div>

          {/* Right page: stamps + a boarding-pass style stat card */}
          <div className="relative">
            <div className="flex flex-wrap gap-4 justify-center md:justify-end mb-8">
              {destinations.map((d) => (
                <StampBadge key={d.code} code={d.code} name={d.name} rotate={d.rotate} />
              ))}
            </div>
            <div className="bg-paper text-navy rounded-2xl p-6 shadow-2xl max-w-sm ml-auto">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-primary-dark" />
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink/60">
                  Track record
                </p>
              </div>
              <p className="font-display text-3xl mb-1">95% approval rate</p>
              <p className="text-sm text-ink/60">across 4,200+ applications since 2014</p>
            </div>
          </div>
        </div>

        <div className="border-t border-paper/10">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <StatTicker stats={stats} />
          </div>
        </div>
      </section>

     
    </>
  );
}
