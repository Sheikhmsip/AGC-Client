export default function StatTicker({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-paper/15">
      {stats.map((stat) => (
        <div key={stat.label} className="px-4 py-2 text-center first:pl-0">
          <p className="font-display text-3xl md:text-4xl text-primary">{stat.value}</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-paper/60 mt-2">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
