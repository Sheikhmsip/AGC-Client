import { Stamp } from 'lucide-react';
import Button from '../components/common/Button.jsx';

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-32 text-center">
      <div className="w-16 h-16 rounded-full border-2 border-dashed border-stamp mx-auto mb-6 flex items-center justify-center">
        <Stamp className="w-7 h-7 text-stamp" strokeWidth={1.75} />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-stamp mb-3">
        Application Refused
      </p>
      <h1 className="font-display text-3xl text-navy mb-3">This page doesn't exist</h1>
      <p className="text-ink/70 mb-8">
        The page you are looking for was moved, renamed, or never filed. Let's get you back on route.
      </p>
      <Button to="/" variant="primary">
        Back to homepage
      </Button>
    </section>
  );
}
