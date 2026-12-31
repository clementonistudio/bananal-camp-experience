import { useTranslation } from '@/lib/language';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { closeOnBackdropClick } from '@/lib/dialog';

const fish = [
  ['Tucunaré Azul', 'azul', 'Cichla piquiti', 'Lester Scalon'],
  ['Tucunaré Pitanga', 'pitanga', 'Ciclha monoculus'],
  ['Aruanã', 'aruana', 'Osteoglossum bicirrhosum', 'Lester Scalon'],
  ['Cachara', 'cachara', 'Pseudoplatystoma punctifer', 'Lester Scalon'],
  ['Pirarucu', 'pirarucu', 'Arapaima gigas', 'Lester Scalon'],
  ['Cachorra', 'cachorra', 'Hydrolycus sp.', 'Lester Scalon'],
  ['Pirarara', 'pirarara', 'Phractocephalus hemioliopterus', 'Lester Scalon'],
  ['Piau Flamengo', 'piau', 'Leporinus fasciatus', 'Lester Scalon'],
  ['Matrinxã', 'matrinxa', 'Brycon sp.', 'Lester Scalon'],
  ['Pacu Ferrada', 'pacu', 'Myloplus schomburgkii'],
] as const;

export function CampSpecies() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, file, scientificName, credit] = fish[active] ?? fish[0];
  const imageUrl = `${import.meta.env.BASE_URL}especies/ilustracoes/${file}.png${file === 'pacu' ? '?v=4' : file === 'pitanga' || file === 'piau' ? '?v=2' : ''}`;
  const highlight = active === 0 && <div className="eyebrow mt-2">{t("O protagonista da Ilha do Bananal")}</div>;

  function move(direction: number) {
    setActive(index => (index + direction + fish.length) % fish.length);
  }

  return (
    <div className="species-layout">
      <div>
        <div className="eyebrow section-eyebrow">{t("As estrelas das nossas águas")}</div>
        <h2 className="section-title">{t("Cada arremesso,")}<br />{t("uma nova ")}<em>{t("história.")}</em></h2>
        <p className="editorial-copy mt-6">{t("A variedade de espécies faz de cada dia uma descoberta. O tucunaré-azul é o grande protagonista da pescaria na região.")}</p>
        <div className="species-list" aria-label={t("Espécies de peixes")}>
          {fish.map(([label], index) => <button type="button" key={label} aria-pressed={index === active} onClick={() => setActive(index)}>{t(label)}</button>)}
        </div>
      </div>
      <figure className="species-gallery m-0 text-center">
        <button type="button" className="species-frame" data-species={file} aria-label={t(`Ampliar ilustração de ${name}`)} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <img key={file} src={imageUrl} alt="" loading="lazy" />
        </button>
        <div className="camp-gallery-controls species-controls">
          <button type="button" aria-label={t("Peixe anterior")} onClick={() => move(-1)}><ChevronLeft /></button>
          <button type="button" aria-label={t("Próximo peixe")} onClick={() => move(1)}><ChevronRight /></button>
        </div>
        <figcaption aria-live="polite">
          <h3 className="fish-title">{t(name)}</h3>
          <p className="species-scientific-name"><i>{scientificName}</i></p>
          {highlight}
          {credit && <p className="species-illustration-credit">{t("Ilustração de referência: ")}{credit}</p>}
        </figcaption>
      </figure>
      <dialog ref={dialog} className="camp-gallery-dialog species-dialog" aria-label={t("Ilustrações dos peixes")} onClick={closeOnBackdropClick} onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        <button type="button" className="camp-gallery-close" aria-label={t("Fechar ilustração")} onClick={() => dialog.current?.close()}><X /></button>
        <div className="species-dialog-stage" data-species={file}>
          <img src={imageUrl} alt="" loading="lazy" />
        </div>
        <div className="species-dialog-label" aria-live="polite">
          <h3 className="fish-title">{t(name)}</h3>
          <p className="species-scientific-name"><i>{scientificName}</i></p>
        </div>
        <div className="camp-gallery-controls camp-gallery-dialog-controls">
          <button type="button" aria-label={t("Peixe anterior")} onClick={() => move(-1)}><ChevronLeft /></button>
          <button type="button" aria-label={t("Próximo peixe")} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </div>
  );
}
