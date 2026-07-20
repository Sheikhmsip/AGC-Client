export default function StampBadge({ code, name, rotate = 0, size = 'md' }) {
  const sizeClasses =
    size === 'lg'
      ? 'w-28 h-28 text-2xl'
      : size === 'sm'
      ? 'w-14 h-14 text-sm'
      : 'w-20 h-20 text-lg';

  return (
    <div
      className={`relative ${sizeClasses}  flex flex-col items-center justify-center  shrink-0`}
      style={{ transform: `rotate(${rotate}deg)` }}
      title={name}
    >
      <span className="font-display font-semibold text-paper">{name}</span>
      <span className="font-mono text-[9px] uppercase tracking-widest text-primary/80 mt-0.5">
        <img src={`https://flagpedia.net/data/flags/w580/${code.toLowerCase()}.webp`}/>
      </span>
    </div>
  );
}
