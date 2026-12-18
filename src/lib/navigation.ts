import NAV_ITEMS from '@/consts/navigation';
import carreras from '@/consts/carreras';
import type { NavDropdown, NavGroup, NavLink } from '@/types/navigation';

export type NavSection = NavLink | NavDropdown;

/** Menú completo, con las carreras convertidas en un dropdown más. */
export const NAV_SECTIONS: NavSection[] = NAV_ITEMS.map((item) =>
  item.type === 'carreras'
    ? {
        type: 'dropdown',
        label: item.label,
        icon: item.icon,
        children: carreras.map((carrera) => ({
          type: 'link',
          label: carrera.nombre,
          href: carrera.link,
          icon: carrera.icono,
          description: carrera.sedes.join(', '),
        })),
      }
    : item
);

const normalize = (path: string) => path.replace(/\/+$/, '') || '/';

/** Compara rutas sin importar la barra final. Los enlaces externos nunca coinciden. */
export function isLinkActive(href: string, currentPath: string): boolean {
  return href.startsWith('/') && normalize(href) === normalize(currentPath);
}

/** Un dropdown o grupo está activo si contiene la página actual. */
export function isNavActive(item: NavSection | NavGroup, currentPath: string): boolean {
  return item.type === 'link'
    ? isLinkActive(item.href, currentPath)
    : item.children.some((child) => isNavActive(child, currentPath));
}
