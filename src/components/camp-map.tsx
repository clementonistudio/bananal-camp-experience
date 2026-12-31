import { useTranslation } from '@/lib/language';
import { useEffect, useRef, useState } from 'react';

export function CampMap() {
  const { t } = useTranslation();
  const surface = useRef<SVGSVGElement>(null);
  const renderer = useRef<{ update: (options: {view: number; cities: boolean; boundary: boolean; rivers: boolean; translate: (text: string) => string}) => void; dispose: () => void } | null>(null);
  const [view, setView] = useState(0);
  const [layers, setLayers] = useState({ cities: true, boundary: true, rivers: true });
  const options = useRef({ view, ...layers, translate: t });
  options.current = { view, ...layers, translate: t };
  useEffect(() => {
    let cancelled = false;

    import('../lib/camp-map-renderer.js').then(module => {
      if (cancelled || !surface.current) return;
      renderer.current = module.createMap(surface.current);
      renderer.current?.update(options.current);
    });
    return () => { cancelled = true; renderer.current?.dispose(); renderer.current = null; };
  }, []);
  useEffect(() => { renderer.current?.update({view, ...layers, translate: t}); }, [view, layers, t]);
  useEffect(() => {
    const section = surface.current?.closest('.location-section');
    const stops = section?.querySelector('.route-stops');
    const map = surface.current?.closest<HTMLElement>('.camp-map');
    if (!section || !stops || !map) return;
    const align = () => {
      const button = section.querySelector('.location-maps-link')?.getBoundingClientRect();
      const top = button?.top ?? stops.getBoundingClientRect().top;
      const bottom = button?.bottom ?? stops.getBoundingClientRect().bottom;
      map.style.setProperty('--map-controls-top', `${top - section.getBoundingClientRect().top}px`);
      map.style.setProperty('--map-controls-height', `${bottom - top}px`);
    };
    const observer = new ResizeObserver(align);
    observer.observe(section);
    observer.observe(stops);
    align();
    document.fonts?.ready.then(align);
    return () => observer.disconnect();
  }, []);

  const controls = () => <>
    <div className="map-views" role="group" aria-label={t("Enquadramento do mapa")}>
      {[t('Percurso'), 'Tocantins', t('Após a balsa')].map((label, index) => <button type="button" key={label} aria-pressed={view === index} onClick={() => setView(index)}>{t(label)}</button>)}
    </div>
    <div className="map-layers" role="group" aria-label={t("Camadas do mapa")}>
      {([['cities', t('Cidades do percurso')], ['boundary', t('Contorno do Tocantins')], ['rivers', t('Linhas dos rios')]] as const).map(([key, label]) => <label key={key}><input type="checkbox" checked={layers[key]} onChange={event => setLayers(previous => ({ ...previous, [key]: event.target.checked }))} />{t(label)}</label>)}
    </div>
  </>;

  return <div className="camp-map">
    <div className="camp-map-frame"><svg ref={surface} className="camp-map-svg" role="img" aria-label={t("Mapa do percurso de Palmas ao Bananal Camp")} /></div>
    <div className="map-controls map-controls-desktop">{controls()}</div>
    <details className="map-controls map-controls-mobile"><summary aria-label={t("Seletores do mapa")} title={t("Seletores do mapa")}><span className="map-menu-icon" aria-hidden="true"><span /><span /><span /></span></summary><div className="map-menu-content">{controls()}</div></details>
    <small className="map-attribution">{t("© Esri, Maxar, Earthstar Geographics, USGS · IBGE · OpenStreetMap · OSRM")}</small>
  </div>;
}
