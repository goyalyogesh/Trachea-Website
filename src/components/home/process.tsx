import { Hammer, MessagesSquare, PenTool, Rocket } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useInView } from '@/hooks/use-in-view';
import { process } from '@/data/services';

const icons = [MessagesSquare, PenTool, Hammer, Rocket];
const colors = ['tomato', 'marigold', 'cobalt', 'jade'];

export function Process() {
  const { ref, state } = useInView<HTMLOListElement>(0.3);

  return (
    <section className="section process" id="process">
      <div className="section-heading">
        <h2>From first chat to launch</h2>
        <p>Four steps, with you involved in each one.</p>
      </div>
      <ol ref={ref} data-motion={state}>
        {process.map((step, index) => {
          const Icon = icons[index];
          return (
            <li key={step.number} className={colors[index]} style={{ '--i': index } as CSSProperties}>
              <span className={`badge ${colors[index]}`}><Icon size={26} aria-hidden="true" /></span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
