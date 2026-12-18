import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FocusEvent, KeyboardEvent, PointerEvent } from 'react';
import { ChevronDown, Menu, Search } from 'lucide-react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { NAV_SECTIONS, isNavActive } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { MegaPanel, getPanelWidth } from './MegaPanel';

const SPRING = { type: 'spring', stiffness: 420, damping: 40 } as const;
const OPEN_DELAY = 80;
// Da tiempo a cruzar el espacio entre la barra y el panel
const CLOSE_DELAY = 180;

const FOCUS_RING = 'outline-unag-yellow focus-visible:outline-2';
const ICON_BUTTON = cn(
  'grid size-10 xl:size-9 shrink-0 cursor-pointer place-items-center rounded-[14px_4px_14px_4px] transition-colors duration-200 hover:bg-white/15',
  FOCUS_RING
);

function moveTo(value: MotionValue<number>, target: number, jump: boolean) {
  if (jump) value.jump(target);
  else animate(value, target, SPRING);
}

const onlyMouse = (action: () => void) => (e: PointerEvent) => {
  if (e.pointerType === 'mouse') action();
};

interface Props {
  currentPath: string;
  logo: { src: string; width: number; height: number };
}

export default function Navbar({ currentPath, logo }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;

  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const pointerType = useRef('');
  const panelVisible = useRef(false);
  const pillVisible = useRef(false);

  const panelX = useMotionValue(0);
  const panelWidth = useMotionValue(360);
  const panelHeight = useMotionValue(0);
  const pillX = useMotionValue(0);
  const pillWidth = useMotionValue(0);

  const openSection = openIndex === null ? null : NAV_SECTIONS[openIndex];
  const activeIndex = NAV_SECTIONS.findIndex((section) => isNavActive(section, currentPath));
  // La pastilla sigue al cursor o al menú abierto y, si no hay, descansa en la página actual
  const pillIndex = hovered ?? openIndex ?? (activeIndex === -1 ? null : activeIndex);

  const getTrigger = (index: number) =>
    listRef.current?.querySelector<HTMLElement>(`[data-nav-index="${index}"]`);

  const show = (index: number | null) => {
    window.clearTimeout(timer.current);
    if (index !== null) setDirection(openIndex === null ? 0 : Math.sign(index - openIndex));
    setOpenIndex(index);
  };

  const schedule = (index: number | null, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(index), delay);
  };

  // El panel es uno solo: al cambiar de menú se desplaza y ajusta su tamaño
  useLayoutEffect(() => {
    const root = rootRef.current;
    const trigger = openIndex === null ? null : getTrigger(openIndex);
    const content = panelRef.current?.querySelector<HTMLElement>(`[data-panel="${openIndex}"]`);

    if (!root || !trigger || !content || openSection?.type !== 'dropdown') {
      panelVisible.current = false;
      return;
    }

    const preferred = getPanelWidth(openSection);
    const width = preferred === 'full' ? root.offsetWidth : preferred;
    const left = trigger.getBoundingClientRect().left - root.getBoundingClientRect().left;
    content.style.width = `${width}px`;

    const jump = !panelVisible.current || reduceMotion;
    panelVisible.current = true;

    moveTo(panelX, Math.max(0, Math.min(left - 12, root.offsetWidth - width)), jump);
    moveTo(panelWidth, width, jump);
    moveTo(panelHeight, content.offsetHeight, jump);
  }, [openIndex]);

  useLayoutEffect(() => {
    const trigger = pillIndex === null ? null : getTrigger(pillIndex);
    if (!trigger) {
      pillVisible.current = false;
      return;
    }

    const jump = !pillVisible.current || reduceMotion;
    pillVisible.current = true;

    moveTo(pillX, trigger.offsetLeft, jump);
    moveTo(pillWidth, trigger.offsetWidth, jump);

    // El ancho de los textos cambia al cargar la fuente o al redimensionar
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) {
        moveTo(pillX, trigger.offsetLeft, true);
        moveTo(pillWidth, trigger.offsetWidth, true);
      }
      first = false;
    });
    observer.observe(listRef.current!);
    return () => observer.disconnect();
  }, [pillIndex]);

  useEffect(() => {
    if (openIndex === null) return;

    const close = () => setOpenIndex(null);
    const closeOutside = (e: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };

    document.addEventListener('pointerdown', closeOutside);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      window.removeEventListener('resize', close);
    };
  }, [openIndex]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (openIndex === null) return;
    const trigger = getTrigger(openIndex);

    if (e.key === 'Escape') {
      show(null);
      trigger?.focus();
      return;
    }

    // El panel está después de toda la barra en el DOM: aquí se une el orden
    // del tabulador para que siga a su botón
    const links = panelRef.current?.querySelectorAll<HTMLElement>(`[data-panel="${openIndex}"] a`);
    if (!links?.length) return;

    const forward = e.key === 'Tab' && !e.shiftKey;
    const backward = e.key === 'Tab' && e.shiftKey;
    let next: HTMLElement | null | undefined;

    if (e.target === trigger && (forward || e.key === 'ArrowDown')) {
      next = links[0];
    } else if (backward && e.target === links[0]) {
      next = trigger;
    } else if (forward && e.target === links[links.length - 1]) {
      next =
        getTrigger(openIndex + 1) ??
        rootRef.current?.querySelector<HTMLElement>('[data-nav-search]');
      show(null);
    }

    if (next) {
      e.preventDefault();
      next.focus();
    }
  };

  const handleBlur = (e: FocusEvent) => {
    if (e.relatedTarget && !rootRef.current?.contains(e.relatedTarget)) show(null);
  };

  return (
    <div className="p-3 xl:px-6">
      <div
        ref={rootRef}
        className="relative mx-auto max-w-[1400px]"
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        onPointerLeave={onlyMouse(() => schedule(null, CLOSE_DELAY))}
      >
        <div className="relative flex h-16 items-center gap-2 px-3 text-white [--logo-pad:1.75rem] [--logo-width:8rem] xl:px-0">
          {/* Fondo glass. En escritorio su borde izquierdo encaja con la cápsula del logo */}
          <div
            aria-hidden
            className="navbar-surface absolute inset-0 rounded-2xl bg-unag-dark-green/80 backdrop-blur-md"
          />

          <button
            id="menu-toggle"
            type="button"
            aria-label="Abrir menú"
            aria-controls="mobile-drawer"
            className={cn(ICON_BUTTON, 'relative xl:hidden')}
          >
            <Menu aria-hidden size={22} />
          </button>

          <a
            href="/"
            className={cn(
              'relative flex shrink-0 items-center rounded-md xl:h-full xl:rounded-[30px_8px_44px_8px] xl:bg-unag-dark-green xl:px-(--logo-pad)',
              FOCUS_RING
            )}
          >
            <img {...logo} alt="UNAG, ir al inicio" className="h-auto w-(--logo-width)" />
          </a>

          <nav aria-label="Principal" className="relative hidden xl:mx-auto xl:block">
            <ul
              ref={listRef}
              className="relative flex items-center"
              onPointerLeave={onlyMouse(() => setHovered(null))}
            >
              <AnimatePresence initial={false}>
                {pillIndex !== null && (
                  <motion.li
                    key="pill"
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 rounded-[14px_4px_14px_4px] bg-white/15"
                    style={{ x: pillX, width: pillWidth }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  />
                )}
              </AnimatePresence>

              {NAV_SECTIONS.map((section, index) => {
                const active = isNavActive(section, currentPath);
                const open = openIndex === index;
                const className = cn(
                  'flex h-9 cursor-pointer items-center gap-0.5 rounded-[14px_4px_14px_4px] px-[7px] text-xs font-medium whitespace-nowrap min-[90rem]:px-2.5',
                  FOCUS_RING,
                  active && 'font-bold'
                );

                if (section.type === 'link') {
                  return (
                    <li key={section.label}>
                      <a
                        href={section.href}
                        target={section.target}
                        data-nav-index={index}
                        aria-current={active ? 'page' : undefined}
                        className={cn('relative', className)}
                        onPointerEnter={onlyMouse(() => {
                          setHovered(index);
                          schedule(null, OPEN_DELAY);
                        })}
                      >
                        {section.label}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={section.label}>
                    <button
                      type="button"
                      data-nav-index={index}
                      aria-expanded={open}
                      aria-controls="mega-panel"
                      aria-current={active ? 'true' : undefined}
                      className={cn('relative', className)}
                      onPointerEnter={onlyMouse(() => {
                        setHovered(index);
                        schedule(index, OPEN_DELAY);
                      })}
                      onPointerDown={(e) => {
                        pointerType.current = e.pointerType;
                      }}
                      onClick={() => {
                        // Con mouse ya se abrió al pasar el cursor: el clic no debe cerrarlo
                        show(open && pointerType.current !== 'mouse' ? null : index);
                        pointerType.current = '';
                      }}
                    >
                      {section.label}
                      <ChevronDown
                        aria-hidden
                        size={13}
                        className={cn(
                          'opacity-70 transition-transform duration-300',
                          open && 'rotate-180'
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Pendiente: conectar el buscador del portal y quitar aria-disabled y title */}
          <button
            type="button"
            data-nav-search
            aria-label="Buscar en el portal"
            aria-disabled="true"
            title="Buscador disponible próximamente"
            className={cn(ICON_BUTTON, 'relative ml-auto xl:mr-3 xl:ml-0')}
          >
            <Search aria-hidden size={19} />
          </button>
        </div>

        <AnimatePresence>
          {openSection?.type === 'dropdown' && (
            <motion.div
              key="panel"
              id="mega-panel"
              ref={panelRef}
              className="absolute top-full left-0 mt-2 hidden overflow-hidden rounded-2xl bg-white/95 shadow-xl shadow-black/15 backdrop-blur-md xl:block dark:bg-unag-dark-green/95"
              style={{ x: panelX, width: panelWidth, height: panelHeight }}
              initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onPointerEnter={onlyMouse(() => window.clearTimeout(timer.current))}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={openIndex}
                  data-panel={openIndex}
                  data-lenis-prevent
                  className="absolute top-0 left-0 max-h-[calc(100dvh-9rem)] overflow-y-auto"
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({ opacity: 0, x: reduceMotion ? 0 : dir * 24 }),
                    center: { opacity: 1, x: 0 },
                    exit: (dir: number) => ({ opacity: 0, x: reduceMotion ? 0 : dir * -24 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <MegaPanel section={openSection} currentPath={currentPath} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
