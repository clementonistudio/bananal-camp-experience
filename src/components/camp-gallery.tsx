import { useTranslation } from '@/lib/language';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Play, Volume2, VolumeX, X } from 'lucide-react';
import { closeOnBackdropClick } from '@/lib/dialog';
import { CampVideo } from '@/components/camp-video';

type GalleryItem = { src: string; previewSrc?: string; label: string; video?: boolean; poster?: string; previewVolume?: number };

function PreviewVideo({ item, suspended, onExpand }: { item: GalleryItem; suspended: boolean; onExpand: (trigger: HTMLButtonElement) => void }) {
  const { t } = useTranslation();
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { previewVolume } = item;
  const preferredMute = useRef(true);
  const canPlay = visible && !suspended;

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      const inView = (entry?.intersectionRatio ?? 0) >= 0.25;
      setVisible(inView);
      if (inView) setLoaded(true);
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!canPlay) {
      element.pause();
      return;
    }

    let cancelled = false;
    if (previewVolume !== undefined) element.volume = previewVolume;
    element.muted = preferredMute.current;
    void element.play().catch(() => {
      if (cancelled) return;
      preferredMute.current = true;
      element.muted = true;
      void element.play().catch(() => {});
    });
    return () => { cancelled = true; };
  }, [canPlay, previewVolume]);

  return <>
    <button className="camp-gallery-tile-trigger" type="button" aria-label={t(`Expandir: ${item.label}`)} onClick={event => onExpand(event.currentTarget)}>
      <CampVideo videoRef={video} src={loaded ? (item.previewSrc ?? item.src) : undefined} poster={item.poster} muted loop playsInline preload="none" onVolumeChange={event => setMuted(event.currentTarget.muted)} />
    </button>
    <button className="camp-gallery-sound" type="button" aria-label={t(muted ? 'Ativar som do vídeo' : 'Silenciar vídeo')} onClick={() => {
      const element = video.current;
      if (!element) return;
      if (previewVolume !== undefined) element.volume = previewVolume;
      preferredMute.current = !element.muted;
      element.muted = preferredMute.current;
      void element.play().catch(() => {});
    }}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
    <button className="camp-gallery-expand-mobile" type="button" aria-label={t(`Expandir: ${item.label}`)} onClick={event => onExpand(event.currentTarget)}><Maximize size={18} /></button>
  </>;
}

export function CampGallery({ label, items }: { label: string; items: GalleryItem[] }) {
  const { t } = useTranslation();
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

  function expand(index: number, button: HTMLButtonElement) {
    trigger.current = button;
    setActive(index);
    const galleryDialog = dialog.current;
    galleryDialog?.showModal();
    if (!items[index]?.video && window.matchMedia('(max-width: 640px)').matches && galleryDialog?.requestFullscreen) {
      void galleryDialog.requestFullscreen().catch(() => {});
    }
  }

  return (
    <section className="camp-gallery" aria-label={t(label)}>
      <div className="camp-gallery-mosaic" data-has-more={hasMore}>
        <div className="camp-gallery-track" ref={track} tabIndex={0}>
          {items.map((item, index) => (
            <div key={item.src} className="camp-gallery-tile">
              {item.video ? <PreviewVideo item={item} suspended={selected != null} onExpand={button => expand(index, button)} /> : (
                <button className="camp-gallery-tile-trigger" type="button" aria-label={t(`Expandir: ${item.label}`)} onClick={event => expand(index, event.currentTarget)}>
                  <img src={item.src} alt={t(item.label)} loading="lazy" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="camp-gallery-controls camp-mosaic-controls">
        <button type="button" aria-label={t("Rolar para trás")} disabled={!hasPrevious} onClick={() => scrollMosaic(-1)}><ChevronLeft /></button>
        <button type="button" aria-label={t("Rolar para frente")} disabled={!hasMore} onClick={() => scrollMosaic(1)}><ChevronRight /></button>
      </div>
      <dialog ref={dialog} className="camp-gallery-dialog" data-video={selected?.video || undefined} aria-label={t(label)} onClick={closeOnBackdropClick} onClose={() => { if (document.fullscreenElement === dialog.current) void document.exitFullscreen(); setActive(null); setOffset(0); setTransition(null); swipeStart.current = null; trigger.current?.focus(); }} onKeyDown={event => {
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        <button type="button" className="camp-gallery-close" aria-label={t("Fechar galeria")} onClick={() => dialog.current?.close()}><X /></button>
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
                  relative === 0 ? <CampVideo key={item.src} src={item.src} poster={item.poster} aria-label={t(item.label)} autoPlay playsInline controls onLoadedMetadata={event => {
                    if (item.previewVolume !== undefined) event.currentTarget.volume = item.previewVolume;
                  }} />
                    : item.poster ? <img src={item.poster} alt="" /> : <Play aria-hidden="true" />
                ) : item && <img src={item.src} alt={t(relative === 0 ? item.label : '')} />}
              </div>)}
            </div>
          </div>
          {items.length > 1 && <div className="camp-gallery-controls camp-gallery-dialog-controls">
            <button type="button" aria-label={t("Mídia anterior")} onClick={() => step(-1)}><ChevronLeft /></button>
            <button type="button" aria-label={t("Próxima mídia")} onClick={() => step(1)}><ChevronRight /></button>
          </div>}
        </>}
      </dialog>
    </section>
  );
}
