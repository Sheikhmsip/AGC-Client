import { GraduationCap, Briefcase, Plane, Building2, Users, ArrowRight, MoveRight } from 'lucide-react';
import Button from './Button.jsx';

const icons = {
  GraduationCap,
  Briefcase,
  Plane,
  Building2,
  Users,
};

export default function BoardingPassCard({ service, expanded = false }) {
  const Icon = icons[service.icon] || Plane;

  return (
    <div className="relative flex flex-col rounded-2xl bg-paper shadow-[0_18px_40px_-20px_rgba(18,35,61,0.35)] overflow-hidden">
      {/* Notches at the perforation line */}
      <div className="absolute left-[-14px] top-[132px] w-7 h-7 rounded-full bg-navy-deep" />
      <div className="absolute right-[-14px] top-[132px] w-7 h-7 rounded-full bg-navy-deep" />

      {/* Top stub: service identity */}
      <div className="p-6 pb-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50 mb-2">
              Visa Service
            </p>
            <h3 className="font-display text-2xl text-navy">{service.title}</h3>
            <p className="text-sm text-ink/70 mt-1">{service.tagline}</p>
          </div>
          <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 font-mono text-xs text-ink/70">
          <span className="uppercase tracking-wider">{service.from}</span>
          <MoveRight className="w-4 h-4 text-primary-dark shrink-0" />
          <span className="uppercase tracking-wider">{service.to}</span>
        </div>

        {expanded && <p className="text-sm text-ink/80 mt-4 leading-relaxed">{service.summary}</p>}
      </div>

      {/* Perforated divider */}
      <div className="dashed-divider text-navy/20 mx-6" />

      {/* Bottom stub: data fields, like a ticket stub */}
      <div className="p-6 pt-5 flex items-center justify-between font-mono">
        <div>
          <p className="text-[9px] uppercase tracking-widest text-ink/50">Processing</p>
          <p className="text-sm text-navy font-semibold">{service.processingTime}</p>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest text-ink/50">Documents</p>
          <p className="text-sm text-navy font-semibold">{service.documentsRequired}</p>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest text-ink/50">Success</p>
          <p className="text-sm text-navy font-semibold">{service.successRate}</p>
        </div>
      </div>

      {expanded && (
        <div className="px-6 pb-6 space-y-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2">
              What's included
            </p>
            <ul className="space-y-1.5">
              {service.includes.map((item) => (
                <li key={item} className="text-sm text-ink/80 flex gap-2">
                  <span className="text-primary-dark mt-1">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2">
              Eligibility
            </p>
            <ul className="space-y-1.5">
              {service.eligibility.map((item) => (
                <li key={item} className="text-sm text-ink/80 flex gap-2">
                  <span className="text-primary-dark mt-1">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {!expanded && (
        <div className="px-6 pb-6">
          <Button to="/services" variant="outlineNavy" className="w-full">
            View details
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
