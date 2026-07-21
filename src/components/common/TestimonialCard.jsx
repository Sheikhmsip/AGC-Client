import { Quote } from 'lucide-react';
import StampBadge from './StampBadge.jsx';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-6 flex flex-col gap-4">
      <Quote className="w-6 h-6 text-primary-dark" strokeWidth={1.5} />
      <p className="text-ink/80 text-sm leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="flex items-center justify-between pt-2 mt-auto border-t border-dashed border-navy/15">
        <div>
          <p className="font-display text-navy font-semibold">{testimonial.name}</p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
            {testimonial.service}
          </p>
        </div>
        <StampBadge code={testimonial.destination} name={testimonial.destination} size="sm" rotate={-4} />
      </div>
    </div>
  );
}
