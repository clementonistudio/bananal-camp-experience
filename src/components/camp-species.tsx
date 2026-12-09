import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { closeOnBackdropClick } from '@/lib/dialog';

const fish = [
  ['Tucunaré Azul', 'azul', 'Cichla piquiti', 'Lester Scalon'],
  ['Tucunaré-amarelo', 'amarelo', 'Cichla monoculus', 'Lester Scalon'],
  ['Tucunaré-pitanga', 'pitanga', 'Cichla pleiozona'],
  ['Aruanã', 'aruana', 'Osteoglossum bicirrhosum', 'Lester Scalon'],
  ['Cachara', 'cachara', 'Pseudoplatystoma fasciatum', 'Lester Scalon'],
  ['Pirarucu', 'pirarucu', 'Arapaima gigas', 'Lester Scalon'],
  ['Cachorra', 'cachorra', 'Hydrolycus armatus', 'Lester Scalon'],
  ['Pirarara', 'pirarara', 'Phractocephalus hemioliopterus', 'Lester Scalon'],
  ['Piau', 'piau', 'Leporinus friderici', 'Lester Scalon'],
  ['Matrinxã', 'matrinxa', 'Brycon sp.', 'Lester Scalon'],
  ['Pacu', 'pacu', 'Piaractus mesopotamicus', 'Lester Scalon'],
] as const;

export function CampSpecies() {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, file, scientificName, credit] = fish[active] ?? fish[0];
  const imageUrl = `${import.meta.env.BASE_URL}especies/ilustracoes/${file}.png`;
  const highlight = active === 0 && <div className="eyebrow mt-2">O protagonista da Ilha do Bananal</div>;

  function move(direction: number) {
    setActive(index => (index + direction + fish.length) % fish.length);
  }

  return (
    <div className="species-layout">
      <div>
        <div className="eyebrow section-eyebrow">As estrelas das nossas águas</div>
        <h2 className="section-title">Cada arremesso,<br />uma nova <em>história.</em></h2>
        <p className="editorial-copy mt-6">A variedade de espécies faz de cada dia uma descoberta. O tucunaré-azul é o grande protagonista da pescaria na região.</p>
        <div className="species-list" aria-label="Espécies de peixes">
          {fish.map(([label], index) => <button type="button" key={label} aria-pressed={index === active} onClick={() => setActive(index)}>{label}</button>)}
        </div>
      </div>
      <figure className="species-gallery m-0 text-center">
        <button type="button" className="species-frame" aria-label={`Ampliar ilustração de ${name}`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <img key={file} src={imageUrl} alt="" loading="lazy" />
        </button>
        <div className="camp-gallery-controls species-controls">
          <button type="button" aria-label="Peixe anterior" onClick={() => move(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="Próximo peixe" onClick={() => move(1)}><ChevronRight /></button>
        </div>
        <figcaption aria-live="polite">
          <h3 className="fish-title">{name}</h3>
          <p className="species-scientific-name"><i>{scientificName}</i></p>
          {highlight}
          {credit && <p className="species-illustration-credit">Ilustração de referência: {credit}</p>}
        </figcaption>
      </figure>
      <dialog ref={dialog} className="camp-gallery-dialog species-dialog" aria-label="Ilustrações dos peixes" onClick={closeOnBackdropClick} onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        <button type="button" className="camp-gallery-close" aria-label="Fechar ilustração" onClick={() => dialog.current?.close()}><X /></button>
        <div className="species-dialog-stage">
          <img src={imageUrl} alt="" loading="lazy" />
        </div>
        <div className="species-dialog-label" aria-live="polite">
          <h3 className="fish-title">{name}</h3>
          <p className="species-scientific-name"><i>{scientificName}</i></p>
        </div>
        <div className="camp-gallery-controls camp-gallery-dialog-controls">
          <button type="button" aria-label="Peixe anterior" onClick={() => move(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="Próximo peixe" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </div>
  );
}
