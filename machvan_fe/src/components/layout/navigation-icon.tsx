import { Box, Home, KeyRound, Settings, ShieldCheck, Users } from 'lucide-react';
import type { NavigationGroup, NavigationItem } from '@/config/navigation';

const icons = {
  box: Box,
  home: Home,
  key: KeyRound,
  settings: Settings,
  shield: ShieldCheck,
  users: Users,
};

export function NavigationIcon({
  icon,
  className,
}: {
  icon: NavigationItem['icon'] | NavigationGroup['icon'] | 'home';
  className?: string;
}) {
  const Icon = icons[icon];
  return <Icon className={className} aria-hidden="true" />;
}
