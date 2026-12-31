import { FolderCard } from '@/components/ui';
import type { NavigationItem } from '@/config/navigation';
import { NavigationIcon } from './navigation-icon';
export function AdminSubmenu({ items }: { items: readonly NavigationItem[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-5">
      {items.map((item) => (
        <FolderCard
          key={item.href}
          href={item.href}
          title={item.label}
          description={item.description}
          tone={item.tone}
          icon={<NavigationIcon icon={item.icon} className="size-7" />}
        />
      ))}
    </div>
  );
}
