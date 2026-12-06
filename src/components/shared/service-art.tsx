import { Check, Mic, Play, Search, Send, Sparkles } from 'lucide-react';
import type { ServiceIcon } from '@/data/services';

// Small decorative drawings, one per service. All are hidden from screen readers.
export function ServiceArt({ name }: { name: ServiceIcon }) {
  return (
    <div className={`art art-${name}`} aria-hidden="true">
      {name === 'web' && <div className="art-browser"><span /><span /><span /><i><Search size={13} /> your business near me</i><b /><b /></div>}
      {name === 'mobile' && <div className="art-phone">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div>}
      {name === 'dashboard' && <div className="art-bars">{[38, 60, 48, 76, 66, 92].map(height => <i key={height} style={{ height: `${height}%` }} />)}</div>}
      {name === 'ai' && <div className="art-ai"><p><Sparkles size={15} /> Answer drafted</p><p><Check size={15} /> Follow-up sent</p><p><Mic size={15} /> Message noted</p></div>}
      {name === 'whatsapp' && <div className="art-chat"><p>Are you open today?</p><p>Yes, until 6 PM <Send size={13} /></p></div>}
      {name === 'video' && <div className="art-video"><Play size={30} fill="currentColor" /></div>}
    </div>
  );
}
