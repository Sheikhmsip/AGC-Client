export default function ProcessStep({ step, title, description, isLast }) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <span className="font-mono text-sm text-primary-dark border border-navy/20 rounded-full w-10 h-10 flex items-center justify-center shrink-0">
          {step}
        </span>
        {!isLast && <span className="w-px flex-1 bg-navy/15 mt-2" />}
      </div>
      <div className="pb-10">
        <h3 className="font-display text-xl text-navy mb-1">{title}</h3>
        <p className="text-sm text-ink/70 leading-relaxed max-w-md">{description}</p>
      </div>
    </div>
  );
}
