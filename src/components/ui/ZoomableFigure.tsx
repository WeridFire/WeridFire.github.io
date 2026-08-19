'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

export interface FigureLabels {
  title: string;
  expand: string;
  close: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  hint: string;
}

interface ZoomableFigureProps {
  labels: FigureLabels;
  /** Cornice del contenitore inline (bordo, sfondo, padding) — varia per tipo di grafico. */
  className?: string;
  /** Il grafico non è ancora pronto: niente apertura del viewer. */
  disabled?: boolean;
  children: React.ReactNode;
}

/**
 * Rende un grafico apribile a schermo intero, dove diventa zoomabile e navigabile.
 *
 * Il contenitore è fatto di `span` in display block: in Markdown un'immagine può trovarsi
 * dentro un `<p>`, dove un elemento di blocco sarebbe HTML non valido.
 */
export default function ZoomableFigure({
  labels,
  className,
  disabled,
  children,
}: ZoomableFigureProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    // Il focus è dentro l'overlay che sta per sparire: va riportato sul punto di partenza.
    triggerRef.current?.focus();
  }

  // not-prose: le immagini negli articoli erediterebbero i margini di @tailwindcss/typography,
  // che qui si sommerebbero a quelli del contenitore.
  return (
    <span className={cn('not-prose group relative my-8 block overflow-hidden', className)}>
      {children}

      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={() => setOpen(true)}
        aria-label={labels.expand}
        className="absolute inset-0 flex cursor-zoom-in items-start justify-end p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-default"
      >
        <span
          aria-hidden
          className="pointer-events-none flex size-8 items-center justify-center rounded-full border border-line bg-surface/85 text-muted opacity-0 shadow-card backdrop-blur transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <ExpandIcon />
        </span>
      </button>

      {open && (
        <FigureViewer labels={labels} onClose={close}>
          {children}
        </FigureViewer>
      )}
    </span>
  );
}

/* -------------------------------------------------------------------------- */

interface View {
  scale: number;
  x: number;
  y: number;
}

/** Zoom massimo, come multiplo della scala che fa combaciare il grafico con lo schermo. */
const MAX_ZOOM = 8;
const ZOOM_STEP = 1.4;
const PAN_STEP = 60;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function FigureViewer({
  labels,
  onClose,
  children,
}: {
  labels: FigureLabels;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);

  /** Dimensioni di layout del grafico (immuni alla transform) e scala che lo fa combaciare. */
  const natural = useRef({ w: 0, h: 0 });
  const fit = useRef(1);

  /** Puntatori attivi: uno = trascinamento, due = pinch. */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchDistance = useRef(0);
  /** Inizio dell'ultimo gesto: distingue un clic da un trascinamento e il vuoto dal grafico. */
  const origin = useRef({ x: 0, y: 0, onBackdrop: false });

  const [view, setView] = useState<View>({ scale: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion();

  /** Il grafico non può essere trascinato oltre i propri bordi. */
  const clampView = useCallback((next: View): View => {
    const stage = stageRef.current;
    if (!stage) return next;
    const maxX = Math.max(0, (natural.current.w * next.scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (natural.current.h * next.scale - stage.clientHeight) / 2);
    return { scale: next.scale, x: clamp(next.x, -maxX, maxX), y: clamp(next.y, -maxY, maxY) };
  }, []);

  /**
   * Ricalcola la scala "a schermo": ingrandisce i diagrammi piccoli e rimpicciolisce quelli
   * più alti dello stage, così l'apertura mostra sempre il grafico intero.
   */
  const measure = useCallback(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!stage || !frame || !content) return;

    const w = content.offsetWidth;
    const h = content.offsetHeight;
    if (!w || !h) return;

    natural.current = { w, h };
    const previous = fit.current;
    const next = Math.min(frame.clientWidth / w, frame.clientHeight / h);
    fit.current = next;
    setReady(true);

    setView((v) =>
      // Se l'utente non ha ancora zoomato, si resta "a schermo"; altrimenti si conserva il suo zoom.
      clampView(
        v.scale === previous
          ? { scale: next, x: 0, y: 0 }
          : { ...v, scale: clamp(v.scale, next, next * MAX_ZOOM) },
      ),
    );
  }, [clampView]);

  // useLayoutEffect: la scala iniziale dev'essere pronta prima del primo paint, altrimenti
  // il grafico appare a scala 1 e poi salta.
  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    const stage = stageRef.current;
    const content = contentRef.current;
    if (!stage || !content) return;
    // Le immagini arrivano dopo il layout: la seconda misura è quella buona.
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(content);
    return () => observer.disconnect();
  }, [measure]);

  /** Zoom ancorato a un punto dello schermo: quel punto del grafico resta sotto il cursore. */
  const zoomAt = useCallback(
    (clientX: number, clientY: number, factor: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      // Il centro dello stage coincide con l'origine della transform del frame (inset simmetrici).
      const rect = stage.getBoundingClientRect();
      const cx = clientX - (rect.left + rect.width / 2);
      const cy = clientY - (rect.top + rect.height / 2);
      setView((v) => {
        const scale = clamp(v.scale * factor, fit.current, fit.current * MAX_ZOOM);
        const k = scale / v.scale;
        return clampView({ scale, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k });
      });
    },
    [clampView],
  );

  const zoomCenter = useCallback(
    (factor: number) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
    },
    [zoomAt],
  );

  const reset = useCallback(() => setView({ scale: fit.current, x: 0, y: 0 }), []);

  // Listener nativo e non `onWheel`: React registra `wheel` come passive, dove
  // preventDefault() non ha effetto e la pagina scorrerebbe sotto l'overlay.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    function onWheel(e: WheelEvent) {
      e.preventDefault();
      // ctrlKey = pinch sul trackpad: delta piccoli che vanno amplificati.
      const intensity = e.ctrlKey ? 0.01 : 0.004;
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAt(e.clientX, e.clientY, Math.exp(-clamp(delta, -60, 60) * intensity));
    }
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  // Il corpo della pagina non deve scorrere dietro l'overlay; il padding compensa la
  // scomparsa della scrollbar, che altrimenti farebbe saltare il layout sotto.
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // Prima di setPointerCapture: dopo, il browser reindirizza i click al contenitore
    // e non si saprebbe più se il gesto è partito dal grafico o dal vuoto attorno.
    origin.current = {
      x: e.clientX,
      y: e.clientY,
      onBackdrop: !contentRef.current?.contains(e.target as Node),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(e.pointerId);
    if (!previous) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 1) {
      const dx = e.clientX - previous.x;
      const dy = e.clientY - previous.y;
      setView((v) => clampView({ ...v, x: v.x + dx, y: v.y + dy }));
      return;
    }

    const [a, b] = [...pointers.current.values()];
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinchDistance.current > 0 && distance > 0) {
      zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, distance / pinchDistance.current);
    }
    pinchDistance.current = distance;
  }

  function onPointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchDistance.current = 0;
    if (pointers.current.size === 0) setDragging(false);
  }

  function onDoubleClick(e: React.MouseEvent) {
    if (view.scale > fit.current * 1.05) reset();
    else zoomAt(e.clientX, e.clientY, 2.5);
  }

  /**
   * Clic nel vuoto attorno al grafico = chiudi, ma solo se il puntatore non si è spostato:
   * anche la fine di un trascinamento genera un click, e chiudere lì sarebbe involontario.
   */
  function onStageClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.detail > 1 || !origin.current.onBackdrop) return;
    const moved = Math.hypot(e.clientX - origin.current.x, e.clientY - origin.current.y);
    if (moved < 5) onClose();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = (e.shiftKey ? 3 : 1) * PAN_STEP;
    const pan = (dx: number, dy: number) => {
      e.preventDefault();
      setView((v) => clampView({ ...v, x: v.x + dx, y: v.y + dy }));
    };

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
      // Le frecce muovono l'inquadratura: il grafico scorre nel verso opposto.
      case 'ArrowLeft':
        pan(step, 0);
        break;
      case 'ArrowRight':
        pan(-step, 0);
        break;
      case 'ArrowUp':
        pan(0, step);
        break;
      case 'ArrowDown':
        pan(0, -step);
        break;
      case '+':
      case '=':
        e.preventDefault();
        zoomCenter(ZOOM_STEP);
        break;
      case '-':
      case '_':
        e.preventDefault();
        zoomCenter(1 / ZOOM_STEP);
        break;
      case '0':
        e.preventDefault();
        reset();
        break;
      case 'Tab':
        trapTab(e, dialogRef.current);
        break;
    }
  }

  const zoomed = view.scale > fit.current * 1.01;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-100 flex flex-col bg-bg/95 backdrop-blur-sm focus:outline-none"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="eyebrow hidden truncate sm:block">{labels.hint}</span>
        <span className="ml-auto flex items-center gap-1.5">
          <ToolbarButton label={labels.zoomOut} onClick={() => zoomCenter(1 / ZOOM_STEP)}>
            <MinusIcon />
          </ToolbarButton>
          <span className="w-12 text-center font-mono text-xs tabular-nums text-muted">
            {ready ? `${Math.round((view.scale / fit.current) * 100)}%` : '—'}
          </span>
          <ToolbarButton label={labels.zoomIn} onClick={() => zoomCenter(ZOOM_STEP)}>
            <PlusIcon />
          </ToolbarButton>
          <ToolbarButton label={labels.reset} onClick={reset} disabled={!zoomed}>
            <ResetIcon />
          </ToolbarButton>
          <span className="mx-1 h-5 w-px bg-line-strong" aria-hidden />
          <ToolbarButton label={labels.close} onClick={onClose}>
            <CloseIcon />
          </ToolbarButton>
        </span>
      </div>

      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDoubleClick={onDoubleClick}
        onClick={onStageClick}
        className={cn(
          'relative flex-1 touch-none overflow-hidden',
          dragging ? 'cursor-grabbing' : zoomed ? 'cursor-grab' : 'cursor-zoom-in',
        )}
      >
        <div
          ref={frameRef}
          className="absolute inset-4 flex items-center justify-center sm:inset-8"
          style={{
            transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
            transition: dragging || reduceMotion ? 'none' : 'transform 140ms ease-out',
            opacity: ready ? 1 : 0,
            willChange: 'transform',
          }}
        >
          {/* Elemento misurato: si adatta al contenuto, da cui scala "a schermo" e limiti di pan. */}
          <span ref={contentRef} className="max-w-full select-none">
            {children}
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Trattiene il focus nell'overlay: gli unici elementi raggiungibili sono i bottoni della barra. */
function trapTab(e: React.KeyboardEvent, dialog: HTMLElement | null) {
  const focusable = dialog?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
  if (!focusable?.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (e.shiftKey && (active === first || active === dialog)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
  }
}

function ToolbarButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors duration-150 hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40 disabled:hover:border-line disabled:hover:text-muted"
    >
      <span aria-hidden>{children}</span>
    </button>
  );
}

const iconProps = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function ExpandIcon() {
  return (
    <svg {...iconProps} width="14" height="14">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg {...iconProps}>
      <path d="M5 12h14" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg {...iconProps}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
