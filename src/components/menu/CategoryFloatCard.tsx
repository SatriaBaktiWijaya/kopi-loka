import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import type MatterNamespace from 'matter-js';
import type { MenuItem, MenuPhoto } from '../../types/kopiLoka';
import { formatCompactK } from '../../utils/formatCurrency';
import './CategoryFloatCard.css';

type MatterModule = typeof MatterNamespace;
let cachedMatterPromise: Promise<MatterModule> | null = null;
function loadMatter(): Promise<MatterModule> {
  if (!cachedMatterPromise) {
    cachedMatterPromise = import('matter-js').then((mod) => mod.default ?? mod);
  }
  return cachedMatterPromise;
}

const PAD = 42;
const CHAR = 6.9;
const GAP = 10;
const ROW = 46;
const DRAG_MIN = 4;
const ZONE_PAD = 8;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface PillSize {
  w: number;
  h: number;
}

interface PillPos {
  x: number;
  y: number;
  r: number;
}

interface PhysicsZone {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface DragState {
  i: number;
  id: number;
  dx: number;
  dy: number;
  sx: number;
  sy: number;
  moved: boolean;
}

interface WorldRef {
  matter: MatterModule | null;
  engine: MatterNamespace.Engine | null;
  bodies: MatterNamespace.Body[];
  phases: number[];
  sizes: PillSize[];
  raf: number;
  last: number;
  t0: number;
  drag: DragState | null;
  zone: PhysicsZone | null;
  live: boolean;
  cancelled: boolean;
}

export interface CategoryFloatCardProps {
  label: string;
  photo: MenuPhoto;
  items: MenuItem[];
  index: number;
  onOpenCategory: () => void;
  onSelectItem: (item: MenuItem) => void;
}

const jitter = (i: number): number => {
  const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

const computeCloudLayout = (
  list: MenuItem[],
  spread: number,
  lift: number,
  tilt: number,
  sizes: PillSize[]
): PillPos[] => {
  const rows: { items: { i: number; pw: number }[]; width: number }[] = [];
  let row: { i: number; pw: number }[] = [];
  let width = 0;

  list.forEach((item, i) => {
    const pw = sizes[i]?.w ?? PAD + (item.name.length + 5) * CHAR;
    if (row.length && width + GAP + pw > spread * 2) {
      rows.push({ items: row, width });
      row = [];
      width = 0;
    }
    row.push({ i, pw });
    width += (row.length > 1 ? GAP : 0) + pw;
  });

  if (row.length) rows.push({ items: row, width });

  const pos: PillPos[] = [];
  rows.forEach((r, ri) => {
    let x = -r.width / 2;
    const shift = (ri % 2 ? 1 : -1) * Math.min(12, spread * 0.08);
    r.items.forEach(({ i, pw }) => {
      const j = jitter(i);
      pos[i] = {
        x: x + pw / 2 + shift + (j - 0.5) * 6,
        y: -lift - (ri + 1) * ROW + 6 - j * 5,
        r: tilt * (j * 2 - 1),
      };
      x += pw + GAP;
    });
  });

  return pos;
};

/**
 * Bespoke KOPI LOKA editorial category card inspired by React Bits FolderFloat:
 * Hovering a category card gently opens it and floats its real menu items
 * into a zero-gravity Matter.js pill cloud where users can toss pills or click
 * straight into customizing any item.
 */
export function CategoryFloatCard({
  label,
  photo,
  items,
  index,
  onOpenCategory,
  onSelectItem,
}: CategoryFloatCardProps) {
  const spread = 148;
  const lift = 18;
  const tilt = 6.5;
  const openDuration = 460;
  const stagger = 38;
  const drift = 0.45;
  const physics = true;

  const [open, setOpen] = useState(false);
  const [popped, setPopped] = useState(-1);
  const [live, setLive] = useState(false);
  const [sizes, setSizes] = useState<PillSize[]>([]);

  const anchorRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const world = useRef<WorldRef>({
    matter: null,
    engine: null,
    bodies: [],
    phases: [],
    sizes: [],
    raf: 0,
    last: 0,
    t0: 0,
    drag: null,
    zone: null,
    live: false,
    cancelled: false,
  });

  const latest = useRef({
    onSelectItem,
    drift,
    reduce: false,
  });
  latest.current = { onSelectItem, drift, reduce: latest.current.reduce };

  const popTimer = useRef<number | undefined>(undefined);
  const liveTimer = useRef<number | undefined>(undefined);

  const n = items.length;
  const pos = useMemo(
    () => computeCloudLayout(items, spread, lift, tilt, sizes),
    [items, spread, lift, tilt, sizes]
  );

  // Subtle horizontal cloud bias on edge columns of the 4-col desktop grid
  const colInRow = index % 4;
  const cloudOffsetX = colInRow === 0 ? 36 : colInRow === 3 ? -36 : 0;

  const labelsKey = items.map((item) => item.id).join('|');

  useLayoutEffect(() => {
    const measure = () => {
      const next: PillSize[] = [];
      for (let i = 0; i < n; i += 1) {
        const el = pillRefs.current[i];
        if (!el) return;
        next.push({ w: el.offsetWidth, h: el.offsetHeight });
      }
      setSizes((prev) =>
        prev.length === next.length &&
        prev.every((s, i) => s.w === next[i].w && s.h === next[i].h)
          ? prev
          : next
      );
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [n, labelsKey]);

  const stopPhysics = useCallback(() => {
    const w = world.current;
    w.cancelled = true;
    window.clearTimeout(liveTimer.current);
    cancelAnimationFrame(w.raf);
    w.raf = 0;

    if (w.engine && w.matter) {
      w.bodies.forEach((b, i) => {
        const el = pillRefs.current[i];
        const sz = w.sizes[i];
        if (!el || !sz) return;
        el.style.setProperty('--x', `${b.position.x.toFixed(1)}px`);
        el.style.setProperty('--y', `${(b.position.y - sz.h / 2).toFixed(1)}px`);
      });
      w.matter.Composite.clear(w.engine.world, false, true);
      w.matter.Engine.clear(w.engine);
      w.engine = null;
    }

    w.bodies = [];
    w.phases = [];
    w.drag = null;
    w.live = false;
    setLive(false);
  }, []);

  const posKey = pos.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join('|');

  const startPhysics = useCallback(() => {
    const w = world.current;
    if (w.engine || n === 0) return;
    w.cancelled = false;

    void loadMatter().then((Matter) => {
      if (w.cancelled || w.engine) return;
      const { Bodies, Body, Composite, Engine } = Matter;

      const els: HTMLButtonElement[] = [];
      for (let i = 0; i < n; i += 1) {
        const el = pillRefs.current[i];
        if (!el) return;
        els.push(el);
      }

      w.matter = Matter;
      const engine = Engine.create({ gravity: { x: 0, y: 0, scale: 0.001 } });
      engine.enableSleeping = false;
      w.engine = engine;
      w.sizes = els.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));

      const ys = pos.map((p) => p.y);
      const zone: PhysicsZone = {
        left: -spread - ZONE_PAD,
        right: spread + ZONE_PAD,
        top: Math.min(...ys) - ZONE_PAD,
        bottom: -lift + 12,
      };
      w.zone = zone;

      w.phases = els.map((_, i) => jitter(i) * Math.PI * 2);
      w.bodies = els.map((_, i) => {
        const { w: bw, h: bh } = w.sizes[i];
        return Bodies.rectangle(pos[i].x, pos[i].y + bh / 2, bw, bh, {
          chamfer: { radius: Math.min(bh / 2 - 1, 16) },
          restitution: 0.55,
          friction: 0,
          frictionAir: 0.085,
          inertia: Infinity,
        });
      });

      const T = 80;
      const walls = [
        Bodies.rectangle(
          (zone.left + zone.right) / 2,
          zone.top - T / 2,
          zone.right - zone.left + 2 * T,
          T,
          { isStatic: true }
        ),
        Bodies.rectangle(
          (zone.left + zone.right) / 2,
          zone.bottom + T / 2,
          zone.right - zone.left + 2 * T,
          T,
          { isStatic: true }
        ),
        Bodies.rectangle(
          zone.left - T / 2,
          (zone.top + zone.bottom) / 2,
          T,
          zone.bottom - zone.top + 2 * T,
          { isStatic: true }
        ),
        Bodies.rectangle(
          zone.right + T / 2,
          (zone.top + zone.bottom) / 2,
          T,
          zone.bottom - zone.top + 2 * T,
          { isStatic: true }
        ),
      ];

      Composite.add(engine.world, [...w.bodies, ...walls]);
      w.live = true;
      w.last = 0;
      w.t0 = performance.now();
      setLive(true);

      const tick = (now: number) => {
        const s = world.current;
        if (!s.engine) return;
        const dt = s.last ? Math.min(32, now - s.last) : 16;
        s.last = now;
        const t = (now - s.t0) / 1000;
        const k = latest.current.drift * 0.000045 * Math.min(1, t / 2);

        s.bodies.forEach((b, i) => {
          if (s.drag && s.drag.i === i) return;
          const ph = s.phases[i] ?? 0;
          Body.applyForce(b, b.position, {
            x: Math.sin(t * 0.9 + ph) * k * b.mass,
            y: Math.cos(t * 1.25 + ph * 1.7) * k * b.mass,
          });
        });

        Engine.update(s.engine, dt);

        s.bodies.forEach((b, i) => {
          const el = pillRefs.current[i];
          const sz = s.sizes[i];
          if (!el || !sz) return;
          el.style.setProperty('--x', `${b.position.x.toFixed(1)}px`);
          el.style.setProperty('--y', `${(b.position.y - sz.h / 2).toFixed(1)}px`);
        });

        s.raf = requestAnimationFrame(tick);
      };

      w.raf = requestAnimationFrame(tick);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, spread, lift, posKey]);

  const setOpenState = useCallback(
    (next: boolean) => {
      if (!next) {
        stopPhysics();
      } else {
        // Restore clean initial cloud layout before every rise
        pos.forEach((p, i) => {
          const el = pillRefs.current[i];
          if (!el) return;
          el.style.setProperty('--x', `${p.x.toFixed(1)}px`);
          el.style.setProperty('--y', `${p.y.toFixed(1)}px`);
        });
      }
      setOpen((prev) => (prev === next ? prev : next));
    },
    [stopPhysics, pos]
  );

  useEffect(() => {
    window.clearTimeout(liveTimer.current);
    if (!open || !physics || latest.current.reduce) {
      stopPhysics();
      return undefined;
    }
    liveTimer.current = window.setTimeout(
      startPhysics,
      openDuration + Math.max(0, n - 1) * stagger + 70
    );
    return () => window.clearTimeout(liveTimer.current);
  }, [open, physics, openDuration, stagger, n, startPhysics, stopPhysics]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      latest.current.reduce = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(popTimer.current);
      stopPhysics();
    },
    [stopPhysics]
  );

  const pickItem = (item: MenuItem, i: number) => {
    window.clearTimeout(popTimer.current);
    setPopped(i);
    popTimer.current = window.setTimeout(() => setPopped(-1), 280);
    setOpenState(false);
    latest.current.onSelectItem(item);
  };

  const pointerAt = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const r = anchorRef.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : { x: 0, y: 0 };
  };

  const handlePillDown = (e: ReactPointerEvent<HTMLButtonElement>, i: number) => {
    const w = world.current;
    if (!w.live || e.button !== 0) return;
    const b = w.bodies[i];
    if (!b) return;
    const p = pointerAt(e);
    w.drag = {
      i,
      id: e.pointerId,
      dx: b.position.x - p.x,
      dy: b.position.y - p.y,
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture failures
    }
  };

  const handlePillMove = (e: ReactPointerEvent<HTMLButtonElement>, i: number) => {
    const w = world.current;
    const d = w.drag;
    if (!d || d.i !== i || d.id !== e.pointerId) return;

    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) >= DRAG_MIN) {
      d.moved = true;
      e.currentTarget.setAttribute('data-drag', '');
    }
    if (!d.moved) return;

    const b = w.bodies[i];
    const sz = w.sizes[i];
    const z = w.zone;
    if (!b || !sz || !z || !w.matter) return;

    const p = pointerAt(e);
    const x = Math.min(z.right - sz.w / 2, Math.max(z.left + sz.w / 2, p.x + d.dx));
    const y = Math.min(z.bottom - sz.h / 2, Math.max(z.top + sz.h / 2, p.y + d.dy));
    w.matter.Body.setVelocity(b, {
      x: (x - b.position.x) * 0.58,
      y: (y - b.position.y) * 0.58,
    });
    w.matter.Body.setPosition(b, { x, y });
  };

  const handlePillUp = (
    e: ReactPointerEvent<HTMLButtonElement>,
    i: number,
    item: MenuItem
  ) => {
    const w = world.current;
    const d = w.drag;
    if (!d || d.i !== i || d.id !== e.pointerId) return;

    w.drag = null;
    e.currentTarget.removeAttribute('data-drag');
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture release failures
    }

    if (!d.moved && e.type === 'pointerup') {
      pickItem(item, i);
    }
  };

  const rootStyle = {
    '--cf-spread': `${spread}px`,
    '--cf-lift': `${lift}px`,
    '--cf-open': `${openDuration}ms`,
    '--cf-close': `${Math.round(openDuration * 0.58)}ms`,
    '--cf-stagger': `${stagger}ms`,
    '--cf-n': n,
    '--cf-cloud-x': `${cloudOffsetX}px`,
  } as MotionStyle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.035, 0.24),
        ease: EASE_OUT,
      }}
      className="category-float"
      data-open={open ? '' : undefined}
      data-live={live ? '' : undefined}
      data-physics={physics ? '' : undefined}
      style={rootStyle}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setOpenState(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse' && !world.current.drag) setOpenState(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          setOpenState(false);
        }
      }}
    >
      {/* Floating Menu Item Pills (Desktop Hover Cloud) */}
      <div ref={anchorRef} className="category-float__items hidden sm:block">
        {items.map((item, i) => {
          const p = pos[i] ?? { x: 0, y: -40, r: 0 };
          const pillStyle = {
            '--i': i,
            '--x': `${p.x.toFixed(1)}px`,
            '--y': `${p.y.toFixed(1)}px`,
            '--r': `${p.r.toFixed(2)}deg`,
          } as CSSProperties;

          return (
            <button
              key={item.id}
              ref={(el) => {
                pillRefs.current[i] = el;
              }}
              type="button"
              className="category-float__item"
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              data-pop={popped === i ? '' : undefined}
              style={pillStyle}
              onPointerDown={(e) => handlePillDown(e, i)}
              onPointerMove={(e) => handlePillMove(e, i)}
              onPointerUp={(e) => handlePillUp(e, i, item)}
              onPointerCancel={(e) => handlePillUp(e, i, item)}
              onClick={(e) => {
                if (!world.current.live || e.detail === 0) pickItem(item, i);
              }}
            >
              <span className="category-float__pill-inner">
                {item.isSignature && (
                  <span className="category-float__dot" aria-hidden="true" />
                )}
                <span>{item.name}</span>
                <span className="category-float__price">
                  {formatCompactK(item.price)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle Paper Menu-Slip Edge */}
      <span className="category-float__slip hidden sm:block" aria-hidden="true" />

      {/* Main Category Card */}
      <button
        type="button"
        onClick={() => {
          setOpenState(false);
          onOpenCategory();
        }}
        className="category-float__card group"
      >
        <div className="category-float__media">
          <img
            src={photo.src}
            alt={label}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="mt-3.5 flex items-baseline justify-between gap-2 px-1 pb-0.5">
          <span className="truncate text-sm sm:text-base font-semibold tracking-tight text-charcoal transition-colors group-hover:text-lassie-text">
            {label}
          </span>
          <span className="font-mono-tabular shrink-0 text-[11px] font-medium text-muted">
            {n} menu
          </span>
        </div>
      </button>
    </motion.div>
  );
}
