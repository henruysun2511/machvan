import { Box, KeyRound, ShieldCheck, Users } from 'lucide-react';
import type { NavigationItem } from '@/config/navigation';
const icons = { box: Box, key: KeyRound, shield: ShieldCheck, users: Users };
export function NavigationIcon({
  icon,
  className,
}: {
  icon: NavigationItem['icon'];
  className?: string;
}) {
  const Icon = icons[icon];
  return <Icon className={className} aria-hidden="true" />;
}
