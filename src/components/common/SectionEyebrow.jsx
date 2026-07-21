export default function SectionEyebrow({ children, tone = 'dark' }) {
  const toneClass = tone === 'dark' ? 'text-primary' : 'text-primary-dark';
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.3em] ${toneClass} mb-4`}>
      {children}
    </p>
  );
}
