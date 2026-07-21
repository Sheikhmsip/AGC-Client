import { ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '../components/common/Button.jsx';
import StatTicker from '../components/common/StatTicker.jsx';
import { destinations } from '../data/countries.js';
import { stats } from '../data/stats.js';
import StampBadge from '../components/common/StampBadge.jsx';
import SectionEyebrow from '../components/common/SectionEyebrow.jsx';
import BoardingPassCard from '../components/common/BoardingPassCard.jsx';
import { services } from '../data/services.js';
import ProcessStep from '../components/common/ProcessStep.jsx';
import { process } from '../data/process.js';
import TestimonialCard from '../components/common/TestimonialCard.jsx';
import { testimonials } from '../data/testimonials.js';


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
 {/* SERVICES OVERVIEW */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow tone="light">Services</SectionEyebrow>
        <h2 className="font-display text-3xl md:text-4xl text-navy mb-4 max-w-lg">
          Every route abroad, one file at a time
        </h2>
        <p className="text-ink/70 max-w-xl mb-12">
          Pick the visa that matches your plan. Each one comes with a fixed process, a document
          checklist, and a consultant who has filed it before.
        </p>
        <div className="grid md:grid-cols-3 gap-x-8 gap-y-14">
          {services.slice(0, 3).map((service) => (
            <BoardingPassCard key={service.id} service={service} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Button to="/services" variant="outlineNavy">
            See all services
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* PROCESS — a real sequence, so numbering earns its place here */}
      <section className="bg-navy-soft/5 border-y border-navy/5">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_1.4fr] gap-12">
          <div>
            <SectionEyebrow tone="light">The Process</SectionEyebrow>
            <h2 className="font-display text-3xl text-navy mb-4">
              Five stops between here and your visa
            </h2>
            <p className="text-ink/70 max-w-sm">
              We run the same disciplined process for every applicant, regardless of destination
              or visa type.
            </p>
          </div>
          <div>
            {process.map((item, i) => (
              <ProcessStep
                key={item.step}
                step={item.step}
                title={item.title}
                description={item.description}
                isLast={i === process.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow tone="light">Applicants who have travelled</SectionEyebrow>
        <h2 className="font-display text-3xl text-navy mb-12 max-w-lg">
          What the process looks like from their side
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-primary">
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy mb-2">
              Ready to find out which visa fits?
            </h2>
            <p className="text-navy/70 max-w-md">
              A 30-minute consultation is enough to map your route, timeline, and document list.
            </p>
          </div>
          <Button to="/contact" variant="outlineNavy" className="bg-navy text-paper border-navy hover:bg-navy-soft shrink-0">
            Book Free Consultation
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
     
    </>
  );
}
