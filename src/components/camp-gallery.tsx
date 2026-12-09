import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { closeOnBackdropClick } from '@/lib/dialog';

type GalleryItem = { src: string; label: string; video?: boolean; poster?: string };

export function CampGallery({ label, items }: { label: string; items: GalleryItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [transition, setTransition] = useState<number | null>(null);
  const selected = active === null ? null : items[active];
  const slides = active === null ? [] : [-1, 0, 1].map(relative => ({
    relative,
    item: items[(active + relative + items.length) % items.length],
  }));

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const update = () => {
      setHasPrevious(element.scrollLeft > 1);
      setHasMore(element.scrollWidth - element.clientWidth - element.scrollLeft > 1);
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    for (const tile of element.children) observer.observe(tile);
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', update);
    };
  }, [items.length]);

  useEffect(() => {
    if (transition === null) return;
    const timer = window.setTimeout(() => {
      setActive(index => index === null ? null : (index + transition + items.length) % items.length);
      setTransition(null);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [transition, items.length]);

  function scrollMosaic(direction: number) {
    const element = track.current;
    if (!element) return;

    element.scrollBy({
      left: (element.clientWidth - 24) * direction,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  function step(direction: number) {
    if (transition !== null || items.length < 2) return;
    setOffset(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(index => index === null ? null : (index + direction + items.length) % items.length);
    } else {
      setTransition(direction);
    }
  }

  return (
    <section className="camp-gallery" aria-label={label}>
      <div className="camp-gallery-mosaic" data-has-more={hasMore}>
        <div className="camp-gallery-track" ref={track} tabIndex={0}>
        {items.map((item, index) => (
          <button key={item.src} className="camp-gallery-tile" type="button" aria-label={`Expandir: ${item.label}`} onClick={event => {
            trigger.current = event.currentTarget;
            setActive(index);
            dialog.current?.showModal();
          }}>
            {item.video ? <video src={selected ? undefined : item.src} poster={item.poster} autoPlay muted loop playsInline preload="metadata" /> : <img src={item.src} alt={item.label} loading="lazy" />}
            {item.video && <span aria-hidden="true"><Play size={18} /></span>}
          </button>
        ))}
        </div>
      </div>
      <div className="camp-gallery-controls camp-mosaic-controls">
        <button type="button" aria-label="Rolar para trás" disabled={!hasPrevious} onClick={() => scrollMosaic(-1)}><ChevronLeft /></button>
        <button type="button" aria-label="Rolar para frente" disabled={!hasMore} onClick={() => scrollMosaic(1)}><ChevronRight /></button>
      </div>
      <dialog ref={dialog} className="camp-gallery-dialog" aria-label={label} onClick={closeOnBackdropClick} onClose={() => { setActive(null); setOffset(0); setTransition(null); swipeStart.current = null; trigger.current?.focus(); }} onKeyDown={event => {
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        <button type="button" className="camp-gallery-close" aria-label="Fechar galeria" onClick={() => dialog.current?.close()}><X /></button>
        {selected && <>
          <div className="camp-gallery-stage"
            onTouchStart={event => {
              if (transition !== null || items.length < 2) return;
              const touch = event.touches[0];
              const video = event.target instanceof HTMLVideoElement ? event.target : null;
              const overVideoControls = touch && video && touch.clientY >= video.getBoundingClientRect().bottom - 56;
              swipeStart.current = touch && event.touches.length === 1 && !overVideoControls
                ? { x: touch.clientX, y: touch.clientY }
                : null;
            }}
            onTouchMove={event => {
              const start = swipeStart.current;
              const touch = event.touches[0];
              if (!start || !touch || event.touches.length !== 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) > Math.abs(dy) * 1.5) {
                const width = event.currentTarget.clientWidth;
                setOffset(Math.max(-width, Math.min(width, dx)));
              }
            }}
            onTouchCancel={() => { swipeStart.current = null; if (offset) step(0); }}
            onTouchEnd={event => {
              const start = swipeStart.current;
              swipeStart.current = null;
              const touch = event.changedTouches[0];
              if (!start || !touch || event.touches.length) { if (offset) step(0); return; }

              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
              else if (offset) step(0);
            }}
          >
            <div className="camp-gallery-slides" data-sliding={transition !== null} style={{
              '--slide-position': `${-100 * (1 + (transition ?? 0))}%`,
              '--slide-offset': `${offset}px`,
            } as CSSProperties}>
              {slides.map(({ relative, item }) => <div key={relative} className="camp-gallery-slide" aria-hidden={relative !== 0}>
                {item?.video ? (
                  relative === 0 ? <video key={item.src} src={item.src} poster={item.poster} aria-label={item.label} autoPlay playsInline controls />
                    : item.poster ? <img src={item.poster} alt="" /> : <Play aria-hidden="true" />
                ) : item && <img src={item.src} alt={relative === 0 ? item.label : ''} />}
              </div>)}
            </div>
          </div>
          {items.length > 1 && <div className="camp-gallery-controls camp-gallery-dialog-controls">
            <button type="button" aria-label="Mídia anterior" onClick={() => step(-1)}><ChevronLeft /></button>
            <button type="button" aria-label="Próxima mídia" onClick={() => step(1)}><ChevronRight /></button>
          </div>}
        </>}
      </dialog>
    </section>
  );
}
