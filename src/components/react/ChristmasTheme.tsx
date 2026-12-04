import { useEffect, useRef, useState } from "react";

import { readSnowPreference, SNOW_EVENT } from "@/lib/christmas";

/**
 * Tema navideño reutilizable cada año.
 *
 * - Se activa solo dentro de la temporada (por defecto 1 dic – 6 ene), sin
 *   tocar nada el próximo año.
 * - Nieve sutil en un canvas fijo (no bloquea clics, se pausa si la pestaña
 *   está oculta y respeta `prefers-reduced-motion`).
 * - Agrega la clase `christmas` a <html> durante la temporada, por si se
 *   quiere colgar otros detalles navideños desde CSS.
 * - El botón para apagar la nieve vive en <AccessibilityDock /> (solo aparece
 *   en temporada); la preferencia se recuerda en localStorage.
 *
 * Uso: <ChristmasTheme client:only="react" />
 * Prueba fuera de temporada: <ChristmasTheme client:only="react" force />
 */

interface Props {
  /** Inicio de temporada (mes 1-12, día). */
  startMonth?: number;
  startDay?: number;
  /** Fin de temporada. Si es anterior al inicio, cruza el cambio de año. */
  endMonth?: number;
  endDay?: number;
  /** Ignora las fechas (útil para probar). */
  force?: boolean;
  /** Máximo de copos en pantallas grandes. */
  maxFlakes?: number;
}

function isInSeason(
  startMonth: number,
  startDay: number,
  endMonth: number,
  endDay: number,
  now = new Date(),
): boolean {
  const today = (now.getMonth() + 1) * 100 + now.getDate();
  const start = startMonth * 100 + startDay;
  const end = endMonth * 100 + endDay;

  return start <= end
    ? today >= start && today <= end
    : today >= start || today <= end;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
}

export default function ChristmasTheme({
  startMonth = 12,
  startDay = 1,
  endMonth = 1,
  endDay = 6,
  force = false,
  maxFlakes = 90,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const [snowOn, setSnowOn] = useState(true);

  useEffect(() => {
    if (force || isInSeason(startMonth, startDay, endMonth, endDay)) {
      setActive(true);
    }

    setSnowOn(readSnowPreference());
  }, [force, startMonth, startDay, endMonth, endDay]);

  useEffect(() => {
    const onChange = (e: Event) => setSnowOn((e as CustomEvent<boolean>).detail);

    window.addEventListener(SNOW_EVENT, onChange);

    return () => window.removeEventListener(SNOW_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (!active) return;

    document.documentElement.classList.add("christmas");

    return () => document.documentElement.classList.remove("christmas");
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!active || !snowOn || !canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    const createFlake = (startAnywhere: boolean): Flake => ({
      x: Math.random() * width,
      y: startAnywhere ? Math.random() * height : -10,
      r: 0.8 + Math.random() * 2.2,
      speed: 18 + Math.random() * 32,
      drift: 8 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.45,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(maxFlakes, Math.round(width / 16));

      flakes = Array.from({ length: target }, () => createFlake(true));
    };

    const tick = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05);

      last = time;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        f.y += f.speed * dt;
        f.phase += dt;

        const x = f.x + Math.sin(f.phase) * f.drift;

        if (f.y > height + 10) {
          flakes[i] = createFlake(false);
          continue;
        }

        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.fill();
      }

      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);

      if (!document.hidden) start();
    };

    resize();
    start();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, snowOn, maxFlakes]);

  if (!active) return null;

  if (!snowOn) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
