import { Clapperboard, Globe2, LayoutDashboard, MessageCircle, Smartphone, Sparkles } from 'lucide-react';
import type { ServiceIcon as IconName } from '@/data/services';

const icons = { web: Globe2, mobile: Smartphone, dashboard: LayoutDashboard, ai: Sparkles, whatsapp: MessageCircle, video: Clapperboard };

export function ServiceIcon({ name, size = 31 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return <Icon strokeWidth={1.3} size={size} aria-hidden="true" />;
}
