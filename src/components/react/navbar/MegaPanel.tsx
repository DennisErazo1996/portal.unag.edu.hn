import { ArrowUpRight } from 'lucide-react';
import { isLinkActive } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import type { NavDropdown, NavGroup, NavLink } from '@/types/navigation';
import { SUBMENU_ICONS } from './icons';

const isGroup = (child: NavLink | NavGroup): child is NavGroup => child.type === 'group';
const isLink = (child: NavLink | NavGroup): child is NavLink => child.type === 'link';

/** Ancho del panel según su contenido. `full` ocupa todo el ancho de la barra. */
export function getPanelWidth(section: NavDropdown): number | 'full' {
  if (section.children.some(isGroup)) return 'full';
  return section.children.length > 4 ? 680 : 360;
}

interface LinkProps {
  link: NavLink;
  currentPath: string;
  /** Versión densa para los menús con grupos */
  compact?: boolean;
}

function PanelLink({ link, currentPath, compact = false }: LinkProps) {
  const Icon = SUBMENU_ICONS[link.icon ?? ''];
  const active = isLinkActive(link.href, currentPath);
  const external = !link.href.startsWith('/');

  return (
    <a
      href={link.href}
      target={link.target}
      rel={link.target === '_blank' ? 'noopener' : undefined}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group/link flex rounded-xl text-unag-dark-green -outline-offset-2 outline-unag-green transition-colors duration-200 hover:bg-unag-green/10 focus-visible:outline-2 dark:text-white dark:hover:bg-white/10',
        compact ? 'items-start gap-2.5 px-2.5 py-2' : 'items-center gap-3 p-2.5',
        active && 'bg-unag-green/10 dark:bg-white/10'
      )}
    >
      {Icon && compact && (
        <Icon
          aria-hidden
          size={16}
          className="mt-px shrink-0 text-unag-green dark:text-unag-light-green"
        />
      )}

      {Icon && !compact && (
        <span className="grid size-10 shrink-0 place-items-center rounded-[14px_4px_14px_4px] bg-unag-green/10 text-unag-green transition-colors duration-200 group-hover/link:bg-unag-green group-hover/link:text-white dark:bg-white/10 dark:text-unag-light-green">
          <Icon aria-hidden size={19} />
        </span>
      )}

      <span className="min-w-0 flex-1">
        <span className={cn('block text-[13px] leading-snug', active ? 'font-bold' : 'font-medium')}>
          {link.label}

          {external && (
            <ArrowUpRight
              aria-hidden
              size={13}
              className="ml-1 inline-block align-[-1px] opacity-50 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          )}

          {link.target === '_blank' && <span className="sr-only"> (abre en otra pestaña)</span>}
        </span>

        {link.description && (
          <span className="mt-0.5 block text-[12px] leading-snug text-unag-dark-green/70 dark:text-white/70">
            {link.description}
          </span>
        )}
      </span>
    </a>
  );
}

interface Props {
  section: NavDropdown;
  currentPath: string;
}

// En div: global.css fuerza otro color a `p.font-bold` en modo oscuro
const HEADING = 'px-2.5 pt-1 pb-2 text-[14px] font-bold text-unag-dark-green dark:text-white';

export function MegaPanel({ section, currentPath }: Props) {
  const groups = section.children.filter(isGroup);
  const links = section.children.filter(isLink);

  if (groups.length > 0) {
    // Los grupos largos van en su propia columna y los cortos se apilan en la última
    const long = groups.filter((group) => group.children.length > 3);
    const short = groups.filter((group) => group.children.length <= 3);
    const columns = [...long.map((group) => [group]), ...(short.length ? [short] : [])];

    return (
      <div className="p-4">
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
        >
          {columns.map((column) => (
            <div key={column[0].title} className="space-y-4">
              {column.map((group) => (
                <div key={group.title}>
                  <div className={HEADING}>{group.title}</div>

                  {group.children.map((link) => (
                    <PanelLink key={link.href} link={link} currentPath={currentPath} compact />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        {links.length > 0 && (
          <div className="mt-4 flex gap-2 rounded-xl bg-unag-dark-green/5 p-1.5 dark:bg-white/5">
            {links.map((link) => (
              <PanelLink key={link.href} link={link} currentPath={currentPath} compact />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-3">
      {section.title && <div className={HEADING}>{section.title}</div>}

      <div className={cn('grid gap-1', links.length > 4 && 'grid-cols-2')}>
        {links.map((link) => (
          <PanelLink key={link.href} link={link} currentPath={currentPath} />
        ))}
      </div>
    </div>
  );
}
