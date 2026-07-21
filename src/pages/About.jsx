import { Compass, HeartHandshake, Scale } from 'lucide-react';
import SectionEyebrow from '../components/common/SectionEyebrow.jsx';
import { team, timeline } from '../data/team.js';

const values = [
  {
    icon: Compass,
    title: 'Honest guidance',
    description:
      'If a visa route doesn\u2019t fit your situation, we say so before you spend time or money on it.',
  },
  {
    icon: Scale,
    title: 'Documentation discipline',
    description:
      'Most refusals come from paperwork, not eligibility. We treat every document as if it decides the case.',
  },
  {
    icon: HeartHandshake,
    title: 'One consultant, start to finish',
    description:
      'You work with the same person from first meeting to visa stamp — no handoffs, no repeating your story.',
  },
];

export default function About() {
  return (
    <>
      <section className="bg-navy text-paper">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-5">
            Who We Are
          </p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-5">
            Built by people who\u2019ve filed the paperwork themselves
          </h1>
          <p className="text-paper/70 max-w-xl">
            Wayfarer started in a single room in Sylhet in 2014, helping a handful of students
            apply to universities abroad. Eleven years later, the same principle still holds:
            treat every application like it\u2019s the only one that matters.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow tone="light">What We Hold To</SectionEyebrow>
        <h2 className="font-display text-3xl text-navy mb-12 max-w-lg">
          Three things that don\u2019t change between cases
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-navy/10 p-6">
              <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center mb-5">
                <v.icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-xl text-navy mb-2">{v.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE - real chronology, numbering by year is justified */}
      <section className="bg-navy-soft/5 border-y border-navy/5">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <SectionEyebrow tone="light">Since 2014</SectionEyebrow>
          <h2 className="font-display text-3xl text-navy mb-12">How we got here</h2>
          <div className="space-y-8">
            {timeline.map((item) => (
              <div key={item.year} className="flex gap-6 items-baseline">
                <span className="font-mono text-primary-dark text-lg w-16 shrink-0">{item.year}</span>
                <p className="text-ink/80 border-l border-dashed border-navy/20 pl-6">
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <SectionEyebrow tone="light">The Team</SectionEyebrow>
        <h2 className="font-display text-3xl text-navy mb-12 max-w-lg">
          Consultants, not call-center agents
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="rounded-2xl border border-navy/10 p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-navy mx-auto mb-4 flex items-center justify-center">
                <span className="font-display text-primary text-xl">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
              <h3 className="font-display text-lg text-navy">{member.name}</h3>
              <p className="font-mono text-[11px] uppercase tracking-widest text-primary-dark mt-1">
                {member.role}
              </p>
              <p className="text-sm text-ink/60 mt-2">{member.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
