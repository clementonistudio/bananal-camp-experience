import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, Menu, X, MapPin, Check, Minus, BedDouble, Wind, ShowerHead, Sun, Bug, Shirt, Backpack, Fish, Droplets, CalendarDays, Instagram, Facebook, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CampGallery } from '@/components/camp-gallery';
import river from '@/assets/river.jpg.asset.json';
import { announcement, months, weeks, consultationMessage, whatsappUrl, shouldShowAnnouncement, schedule } from '@/lib/camp';
import { CampSpecies } from '@/components/camp-species';
import logo from '@/assets/logo-bananal-camp.png.asset.json';
import aerial from '@/assets/aerial.jpg.asset.json';
import fishing from '@/assets/fishing.jpg.asset.json';
import lodge from '@/assets/lodge.jpg.asset.json';
import meals from '@/assets/meals.jpg.asset.json';
import boat from '@/assets/boat.jpg.asset.json';
import bathroom from '@/assets/bathroom.jpg.asset.json';

function assetUrl(asset: { project_id: string; url: string }) {
  return import.meta.env.MODE === 'pages' || import.meta.env.DEV
    ? `https://id-preview--${asset.project_id}.lovable.app${asset.url}`
    : asset.url;
}

const shareUrl = import.meta.env.MODE === 'pages'
  ? 'https://clementonistudio.github.io/bananal-camp-experience/'
  : 'https://www.bananalcamp.com.br/';
const shareImage = `${shareUrl}hero-compartilhamento.jpg`;
const heroAlt = 'Vista aérea do píer e dos barcos do Bananal Camp junto à mata e às águas da Ilha do Bananal';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Bananal Camp | Pesca esportiva na Ilha do Bananal — Temporada 2027' },
    { name: 'description', content: 'Viva 4 dias de pesca e 5 noites no Bananal Camp, na Ilha do Bananal, Tocantins. Conheça a eco pousada e consulte a temporada de junho a outubro de 2027.' },
    { property: 'og:title', content: 'Bananal Camp — Temporada de Pesca 2027' },
    { property: 'og:description', content: 'Pesca esportiva, natureza e hospitalidade na Ilha do Bananal, Tocantins. Junho a outubro de 2027.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: shareUrl },
    { property: 'og:image', content: shareImage },
    { property: 'og:image:type', content: 'image/jpeg' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: heroAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: shareImage },
  ] }),
  component: Index,
});

const navigation = [ ['experiencia', 'A experiência'], ['localizacao', 'Como chegar'], ['especies', 'Espécies'], ['pousada', 'A pousada'], ['refeicoes', 'Refeições'], ['embarcacoes', 'Embarcações'], ['levar', 'O que levar'], ['guias', 'Guias locais'], ['pacote', 'O pacote'], ['datas', 'Consulte datas'] ] as const;
const included = ['Chalé com ar-condicionado e chuveiro elétrico', 'Café da manhã, almoço e jantar', 'Traslado de Barreira da Cruz ao Bananal Camp', 'Pesca das 7h às 12h e das 13h às 18h', 'Barcos plataformados, combustível e guias locais', 'Água mineral com e sem gás'];
const excluded = ['Deslocamento até Barreira da Cruz–TO', 'Equipamentos e licença de pesca', 'Itens pessoais', 'Bebidas destiladas', 'Gorjetas opcionais'];

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.7 0h-4.05v16.35a3.5 3.5 0 1 1-3.5-3.5c.37 0 .72.06 1.05.16V8.91a7.55 7.55 0 1 0 6.5 7.44V8.07A10.6 10.6 0 0 0 23 10.1V6.05A6.3 6.3 0 0 1 16.7 0Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.15-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.254c.002-5.45 4.437-9.884 9.887-9.884a9.82 9.82 0 0 1 7.021 2.91 9.82 9.82 0 0 1 2.896 7.026c-.002 5.45-4.437 9.885-9.921 9.885m8.413-18.298A11.815 11.815 0 0 0 12.054 0C5.495 0 .16 5.335.157 11.893c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.69 1.448h.005c6.558 0 11.894-5.336 11.897-11.895a11.821 11.821 0 0 0-3.491-8.412Z" />
    </svg>
  );
}

function Index() {
  const [showNotice, setShowNotice] = useState(announcement.active);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [month, setMonth] = useState<string>('Junho');
  const [week, setWeek] = useState<number | null>(null);
  const bookingMessage = week === null ? null : consultationMessage(month, week);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || CSS.supports('animation-timeline: view()') || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('section-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    main.classList.add('scroll-reveal-ready');
    main.querySelectorAll(':scope > .section-camp').forEach(section => observer.observe(section));
    return () => {
      observer.disconnect();
      main.classList.remove('scroll-reveal-ready');
    };
  }, []);

  useEffect(() => {
    try { setShowNotice(shouldShowAnnouncement(localStorage.getItem('camp-closed-notice'))); } catch { /* Storage can be unavailable. */ }
    const onScroll = () => setShowTop(window.scrollY > 450);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); triggerRef.current?.focus(); }
      if (event.key === 'Tab') {
        const controls = menuRef.current?.querySelectorAll<HTMLElement>('a, button');
        const first = controls?.[0]; const last = controls?.[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  function closeNotice() {
    setShowNotice(false);
    try { localStorage.setItem('camp-closed-notice', announcement.id); } catch { /* Still close for this visit. */ }
  }

  return <>
    {showNotice && <div className="announcement"><p>{announcement.text}{' '}<a href="#datas">Clique aqui</a>.</p><Button variant="ghost" size="icon" className="announcement-close" onClick={closeNotice} aria-label="Fechar aviso"><X /></Button></div>}
    <header className="camp-header" id="inicio"><div className="container-camp"><a href="#inicio" aria-label="Bananal Camp — início"><img className="logo" src={assetUrl(logo)} alt="Bananal Camp" /></a><Button ref={triggerRef} variant="ghost" className="menu-trigger" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>MENU <Menu /></Button></div></header>
    <main ref={mainRef}>
      <section className="hero-camp" aria-label="Bananal Camp — temporada 2027">
        <img className="hero-photo" src={assetUrl(aerial)} alt={heroAlt} fetchPriority="high" />
        <div className="container-camp hero-inner"><div className="eyebrow hero-coordinates"><MapPin /> -10.587418, -50.256313</div><h1>TEMPORADA 2027<br /><em>Junho a Outubro</em></h1><h2>Ilha do Bananal — Tocantins</h2><p>A maior ilha fluvial do mundo.</p><Button asChild className="camp-cta hero-cta"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Fale pelo WhatsApp <ArrowRight /></a></Button></div>
        <div className="container-camp hero-bottom"><span>Eco pousada de pesca esportiva</span></div>
      </section>

      <section id="experiencia" className="section-camp container-camp">
        <div className="editorial-intro"><div><div className="eyebrow section-eyebrow">Bem-vindo ao Bananal Camp</div><h2 className="section-title">O extraordinário<br />está na <em>natureza.</em></h2></div><div className="editorial-copy"><p>Há lugares onde o tempo passa diferente. Na Ilha do Bananal, os dias começam junto às águas, seguem entre arremessos e terminam com a tranquilidade de estar longe da rotina.</p><p>Pesca esportiva, hospitalidade e uma conexão genuína com a maior ilha fluvial do mundo. <em>Esse é o Bananal Camp.</em></p></div></div>
        <CampGallery label="Galeria da experiência" items={[{src: assetUrl(aerial), label: "Píer do Bananal Camp"}, {src: assetUrl(fishing), label: "Pescaria na Ilha do Bananal"}, {src: assetUrl(river), label: "Águas da Ilha do Bananal"}, {src: assetUrl(boat), label: "Embarcações de pesca"}]} />
      </section>

      <section id="localizacao" className="section-camp section-rule location-section"><div className="container-camp location-grid"><div className="location-map"><img className="location-illustration" src={`${import.meta.env.BASE_URL}mapa-bananal-panorama.png`} alt="Mapa ilustrativo com o contorno de Tocantins, a Ilha do Bananal e o marcador amarelo do Bananal Camp" loading="lazy" /><span className="map-coordinate">Mapa ilustrativo · -10.587418, -50.256313</span></div><div className="location-copy"><div className="eyebrow section-eyebrow">Um destino singular</div><h2 className="section-title">No coração<br />da <em>Ilha do Bananal.</em></h2><div className="editorial-copy mt-6"><p>Em Tocantins, entre águas e mata, a viagem já faz parte da experiência.</p><p>São aproximadamente <strong>285 km desde Palmas</strong>: cerca de 200 km até Lagoa da Confusão e mais 85 km até o destino, incluindo 40 km de estrada de terra.</p></div><div className="route-stops"><span>Palmas<small>Ponto de partida</small></span><ArrowRight /><span>Lagoa da Confusão<small>≈ 200 km</small></span><ArrowRight /><span>Bananal Camp<small>+ 85 km</small></span></div><a className="text-link location-maps-link" href="https://www.google.com/maps/search/?api=1&amp;query=-10.587418%2C-50.256313" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> Veja no Google Maps</a></div></div></section>

      <section id="especies" className="section-camp section-rule container-camp"><CampSpecies /></section>

      <section id="pousada" className="section-camp stay-band"><div className="container-camp"><div className="editorial-intro"><div><div className="eyebrow section-eyebrow">Seu refúgio entre pescarias</div><h2 className="section-title">Rústica na essência.<br /><em>Acolhedora por natureza.</em></h2></div><div className="editorial-copy"><p>Depois de um dia nas águas, é hora de descansar. Os chalés de madeira aproximam você do ambiente natural, com o conforto que faz diferença na sua estadia.</p><div className="amenities"><span><BedDouble /> Cama box</span><span><Wind /> Ar-condicionado</span><span><ShowerHead /> Chuveiro elétrico</span></div></div></div><CampGallery label="Galeria das acomodações" items={[{src: assetUrl(lodge), label: "Quarto do chalé"}, {src: assetUrl(bathroom), label: "Banheiro privativo do chalé"}]} /></div></section>

      <section id="refeicoes" className="section-camp container-camp"><div className="photo-story"><CampGallery label="Galeria de alimentação" items={[{src: assetUrl(meals), label: "Café da manhã na pousada"}]} /><div><div className="eyebrow section-eyebrow">À mesa, como em casa</div><h2 className="section-title">Sabores que<br /><em>também acolhem.</em></h2><div className="editorial-copy"><p>Uma pausa para compartilhar as histórias do dia e aproveitar a hospitalidade da pousada.</p><p><strong>Café da manhã, almoço e jantar</strong> estão incluídos no pacote. Da primeira refeição à última conversa à mesa, você só precisa aproveitar.</p></div></div></div></section>

      <section id="embarcacoes" className="section-camp section-rule boats-band"><div className="container-camp photo-story reverse"><div><div className="eyebrow section-eyebrow">Prontos para o próximo arremesso</div><h2 className="section-title">O rio é o caminho.<br /><em>A pesca, o destino.</em></h2><div className="editorial-copy"><p>Barcos plataformados com motor, bancos giratórios e espaço para a pescaria. A plataforma proporciona estabilidade e conforto durante o dia nas águas.</p><p>Combustível e acompanhamento dos guias locais já fazem parte do seu pacote.</p></div></div><CampGallery label="Galeria das embarcações" items={[{src: assetUrl(boat), label: "Barcos plataformados"}, {src: assetUrl(aerial), label: "Píer e barcos vistos do alto"}]} /></div></section>

      <section id="levar" className="section-camp section-rule container-camp"><div className="packing-layout"><div><div className="eyebrow section-eyebrow">Na sua bagagem</div><h2 className="section-title">Leve o essencial.<br /><em>Volte com histórias.</em></h2><p className="editorial-copy mt-6">Prepare-se para dias ao ar livre e para o clima da Ilha do Bananal.</p></div><ul className="packing-list">{[[Droplets, 'Higiene pessoal'], [Sun, 'Protetor solar'], [Bug, 'Repelente'], [Shirt, 'Roupas leves e proteção solar'], [Fish, 'Equipamentos de pesca'], [Backpack, 'Itens pessoais']].map(([Icon, text]) => { const ItemIcon = Icon as typeof Droplets; return <li key={String(text)}><ItemIcon />{String(text)}</li>; })}</ul></div><div id="guias" className="guides-copy editorial-intro"><div><div className="eyebrow section-eyebrow">Quem conhece estas águas</div><h2 className="section-title">Guias locais.<br /><em>Conhecimento de perto.</em></h2></div><div className="editorial-copy"><p>Os guias locais acompanham a pescaria e conhecem os pontos de pesca da região. Um olhar atento ao ambiente e a experiência de quem tem essas águas como parte do dia a dia.</p><p>Da escolha do ponto ao próximo arremesso, você conta com o acompanhamento da equipe.</p></div></div></section>

      <section id="pacote" className="section-camp package-band"><div className="container-camp"><div className="package-heading"><div><div className="eyebrow section-eyebrow">A sua próxima pescaria</div><h2 className="section-title">4 dias de pesca.<br /><em>5 noites de Bananal Camp.</em></h2></div><Button asChild className="camp-cta"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Consulte datas pelo WhatsApp <ArrowRight /></a></Button></div><div className="package-grid"><div><h3>O que está incluído</h3><ul className="package-list">{included.map(text => <li key={text}><Check />{text}</li>)}</ul></div><div><h3>Despesas à parte</h3><ul className="package-list">{excluded.map(text => <li key={text}><Minus />{text}</li>)}</ul></div><div className="schedule"><h3>Os seus dias por aqui</h3>{schedule.map(item => <div key={item.day}><strong>{item.day}</strong><p>{item.activity}</p></div>)}</div></div><p className="package-note">Ponto de encontro em Barreira da Cruz–TO, onde começa o traslado incluído até o Bananal Camp. Traslado de ida e volta saindo de Palmas sob consulta. A licença de pesca é de responsabilidade do visitante.</p></div></section>

      <section id="datas" className="section-camp container-camp"><div className="booking-heading"><div className="eyebrow">Junho a outubro · Temporada 2027</div><h2 className="section-title">QUAL VAI SER A SUA<br /><em>SEMANA AQUI NO BANANAL CAMP?</em></h2><p>Escolha uma semana que você tenha interesse. Não é uma reserva.</p></div><div className="months" role="tablist" aria-label="Meses da temporada">{months.map(item => <Button key={item} variant="ghost" role="tab" aria-selected={month === item} className="month-button" onClick={() => { setMonth(item); setWeek(null); }}>{item}</Button>)}</div><div className="weeks" aria-label={`Semanas de ${month}`}>{weeks.map(item => <Button key={item} variant="ghost" className="week-button" aria-pressed={week === item} onClick={() => setWeek(item)}>{item}ª semana<small>{month} · 2027</small></Button>)}</div><div className="booking-bottom"><p className="selection-summary">{week ? <><CalendarDays size={17} className="inline mr-2" /><strong>{week}ª semana de {month.toLowerCase()} de 2027</strong></> : 'Uma pescaria inesquecível começa com uma escolha.'}</p><Button asChild className="camp-cta"><a href={whatsappUrl(bookingMessage ?? undefined)} target="_blank" rel="noopener noreferrer">Continuar no WhatsApp <WhatsAppIcon /></a></Button></div><p className="booking-fine">A equipe confirma as datas exatas, a disponibilidade e a reserva durante o atendimento. A seleção de uma semana não garante uma reserva.</p></section>
    </main>

    <footer className="camp-footer"><div className="container-camp"><div className="footer-main"><a href="#inicio" aria-label="Bananal Camp — início"><img src={assetUrl(logo)} className="logo" alt="Bananal Camp" loading="lazy" /></a><div><div className="eyebrow">Eco pousada de pesca esportiva</div><p>Ilha do Bananal · Tocantins · Brasil</p><p className="eyebrow">-10.587418, -50.256313</p></div><div className="footer-socials" aria-label="Redes sociais"><a href="https://www.instagram.com/bananalcamp/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a><a href="https://www.facebook.com/bananalcamp" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a><a href="https://www.youtube.com/@BananalCamp" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={20} /></a><a href="https://www.tiktok.com/@bananalcamp" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><TikTokIcon /></a></div></div><div className="footer-bottom"><span>© Bananal Camp 2027. Todos os direitos reservados.</span><span className="footer-credit">Natureza. Pesca. Histórias. <a href="https://www.instagram.com/clementonistudio/" target="_blank" rel="noopener noreferrer">Clementoni Studio</a></span></div></div></footer>
    <div className="floating-controls">{showTop && <Button variant="ghost" size="icon" className="floating-button top-button" aria-label="Voltar ao topo" title="Voltar ao topo" onClick={() => document.getElementById('inicio')?.scrollIntoView()}><ArrowUp /></Button>}<Button asChild variant="ghost" size="icon" className="floating-button whatsapp-button"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp" title="Conversar pelo WhatsApp"><WhatsAppIcon /></a></Button></div>
    {menuOpen && <div className="nav-overlay" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu de navegação" onClick={event => {
      if (event.target === event.currentTarget) {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }}><div className="container-camp"><div className="nav-top"><a href="#inicio" aria-label="Bananal Camp — início" onClick={() => setMenuOpen(false)}><img className="logo" src={assetUrl(logo)} alt="Bananal Camp" /></a><Button variant="ghost" className="menu-trigger" aria-label="Fechar menu" onClick={() => { setMenuOpen(false); triggerRef.current?.focus(); }}>FECHAR <X /></Button></div><nav className="nav-links">{navigation.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>{String(index + 1).padStart(2, '0')}</small>{label}</a>)}</nav><p className="eyebrow pb-10">Bananal Camp · Ilha do Bananal · Temporada 2027</p></div></div>}
  </>;
}
