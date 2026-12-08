import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, Menu, X, MessageCircle, MapPin, Check, Minus, BedDouble, Wind, ShowerHead, Sun, Bug, Shirt, Backpack, Fish, Droplets, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { announcement, months, weeks, consultationMessage, whatsappUrl, shouldShowAnnouncement, schedule } from '@/lib/camp';
import { brazilPath } from '@/lib/brazil-map';
import logo from '@/assets/logo-bananal-camp.png.asset.json';
import aerial from '@/assets/aerial.jpg.asset.json';
import fishing from '@/assets/fishing.jpg.asset.json';
import lodge from '@/assets/lodge.jpg.asset.json';
import meals from '@/assets/meals.jpg.asset.json';
import boat from '@/assets/boat.jpg.asset.json';
import bathroom from '@/assets/bathroom.jpg.asset.json';
import tucunare from '@/assets/tucunare.png.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Bananal Camp | Pesca esportiva na Ilha do Bananal — Temporada 2027' },
    { name: 'description', content: 'Viva 4 dias de pesca e 5 noites no Bananal Camp, na Ilha do Bananal, Tocantins. Conheça a eco pousada e consulte a temporada de junho a outubro de 2027.' },
    { property: 'og:title', content: 'Bananal Camp — Temporada de Pesca 2027' },
    { property: 'og:description', content: 'Pesca esportiva, natureza e hospitalidade na Ilha do Bananal, Tocantins. Junho a outubro de 2027.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const navigation = [ ['experiencia', 'A experiência'], ['localizacao', 'Como chegar'], ['especies', 'Espécies'], ['pousada', 'A pousada'], ['refeicoes', 'Refeições'], ['embarcacoes', 'Embarcações'], ['levar', 'O que levar'], ['guias', 'Guias locais'], ['pacote', 'O pacote'], ['datas', 'Consulte datas'] ] as const;
const included = ['Chalé com ar-condicionado e chuveiro elétrico', 'Café da manhã, almoço e jantar', 'Traslado de Barreira da Cruz ao Bananal Camp', 'Pesca das 7h às 12h e das 13h às 18h', 'Barcos plataformados, combustível e guias locais', 'Água mineral com e sem gás'];
const excluded = ['Deslocamento até Barreira da Cruz–TO', 'Equipamentos e licença de pesca', 'Itens pessoais', 'Bebidas destiladas', 'Gorjetas opcionais'];

function Index() {
  const [showNotice, setShowNotice] = useState(announcement.active);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [month, setMonth] = useState<string>('Junho');
  const [week, setWeek] = useState<number | null>(null);
  const [contactPending, setContactPending] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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
  function openWhatsApp(message: string) {
    const url = whatsappUrl(message);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
    else { setContactPending(true); document.getElementById('datas')?.scrollIntoView(); }
  }

  return <>
    {showNotice && <div className="announcement"><p>{announcement.text}</p><Button variant="ghost" size="icon" className="announcement-close" onClick={closeNotice} aria-label="Fechar aviso"><X /></Button></div>}
    <header className="camp-header" id="inicio"><div className="container-camp"><a href="#inicio" aria-label="Bananal Camp — início"><img className="logo" src={logo.url} alt="Bananal Camp" /></a><Button ref={triggerRef} variant="ghost" className="menu-trigger" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>MENU <Menu /></Button></div></header>
    <main>
      <section className="hero-camp" aria-label="Bananal Camp — temporada 2027">
        <img className="hero-photo" src={aerial.url} alt="Vista aérea do píer e dos barcos do Bananal Camp junto à mata e às águas da Ilha do Bananal" fetchPriority="high" />
        <div className="container-camp hero-inner"><div className="eyebrow hero-coordinates"><MapPin /> -10.587418, -50.256313</div><h1>TEMPORADA 2027<br /><em>JUNHO A OUTUBRO</em></h1><h2>Ilha do Bananal — Tocantins</h2><p>A maior ilha fluvial do mundo.</p><Button asChild className="camp-cta hero-cta"><a href="#pacote">Conheça o pacote <ArrowRight /></a></Button></div>
        <div className="container-camp hero-bottom"><a href="#experiencia"><ArrowDown size={15} /> A natureza dita o ritmo</a><span>Eco pousada de pesca esportiva</span></div>
      </section>

      <section id="experiencia" className="section-camp container-camp">
        <div className="editorial-intro"><div><div className="eyebrow section-eyebrow">Bem-vindo ao Bananal Camp</div><h2 className="section-title">O extraordinário<br />está na <em>natureza.</em></h2></div><div className="editorial-copy"><p>Há lugares onde o tempo passa diferente. Na Ilha do Bananal, os dias começam junto às águas, seguem entre arremessos e terminam com a tranquilidade de estar longe da rotina.</p><p>Pesca esportiva, hospitalidade e uma conexão genuína com a maior ilha fluvial do mundo. <em>Esse é o Bananal Camp.</em></p><a className="text-link" href="#especies">Descubra a experiência <ArrowRight /></a></div></div>
        <div className="experience-photos"><figure><img src={aerial.url} alt="Píer do Bananal Camp cercado pela mata, com barcos prontos para a pesca" loading="lazy" /><figcaption>Ilha do Bananal · Tocantins</figcaption></figure><figure><img src={fishing.url} alt="Pescador apresenta um tucunaré capturado nas águas da Ilha do Bananal" loading="lazy" /><figcaption>Encontros que ficam na memória</figcaption></figure></div>
      </section>

      <section id="localizacao" className="section-camp section-rule container-camp"><div className="location-grid"><div className="location-map"><svg viewBox="0 0 470 440" role="img" aria-label="Mapa do Brasil com a localização da Ilha do Bananal no Tocantins"><path d={brazilPath} className="map-land" /><circle cx="277.4" cy="185.9" r="15" className="map-border" /><circle cx="277.4" cy="185.9" r="4" className="map-pin" /><path d="M283 180 L320 150 H388" className="map-border" /><text x="322" y="142" className="map-label">BANANAL CAMP</text><text x="220" y="310" className="map-label">BRASIL</text></svg><span className="map-coordinate">-10.587418, -50.256313</span></div><div><div className="eyebrow section-eyebrow">Um destino singular</div><h2 className="section-title">No coração<br />da <em>Ilha do Bananal.</em></h2><div className="editorial-copy mt-6"><p>Em Tocantins, entre águas e mata, a viagem já faz parte da experiência.</p><p>São aproximadamente <strong>285 km desde Palmas</strong>: cerca de 200 km até Lagoa da Confusão e mais 85 km até o destino, incluindo 40 km de estrada de terra.</p></div><div className="route-stops"><span>Palmas<small>Ponto de partida</small></span><ArrowRight /><span>Lagoa da Confusão<small>≈ 200 km</small></span><ArrowRight /><span>Bananal Camp<small>+ 85 km</small></span></div><a className="text-link" href="#pacote">Veja o traslado incluído <ArrowRight /></a></div></div></section>

      <section id="especies" className="section-camp section-rule container-camp"><div className="species-layout"><div><div className="eyebrow section-eyebrow">As estrelas das nossas águas</div><h2 className="section-title">Cada arremesso,<br />uma nova <em>história.</em></h2><p className="editorial-copy mt-6">A variedade de espécies faz de cada dia uma descoberta. O tucunaré-azul é o grande protagonista da pescaria na região.</p><div className="species-list">{['Tucunaré-amarelo', 'Tucunaré-pitanga', 'Aruanã', 'Cachara', 'Pirarucu', 'Cachorra', 'Pirarara', 'Piau', 'Matrinxã', 'Pacu'].map(name => <span key={name}>{name}</span>)}</div></div><figure className="m-0 text-center"><img className="fish-illustration" src={tucunare.url} alt="Ilustração editorial em traço fino de um tucunaré-azul" loading="lazy" /><h3 className="fish-title">Tucunaré-azul</h3><div className="eyebrow mt-2">O protagonista da Ilha do Bananal</div></figure></div></section>

      <section id="pousada" className="section-camp stay-band"><div className="container-camp"><div className="editorial-intro"><div><div className="eyebrow section-eyebrow">Seu refúgio entre pescarias</div><h2 className="section-title">Rústica na essência.<br /><em>Acolhedora por natureza.</em></h2></div><div className="editorial-copy"><p>Depois de um dia nas águas, é hora de descansar. Os chalés de madeira aproximam você do ambiente natural, com o conforto que faz diferença na sua estadia.</p><div className="amenities"><span><BedDouble /> Cama box</span><span><Wind /> Ar-condicionado</span><span><ShowerHead /> Chuveiro elétrico</span></div></div></div><div className="stay-photos"><img src={lodge.url} alt="Quarto do chalé de madeira do Bananal Camp com camas box" loading="lazy" /><img src={bathroom.url} alt="Banheiro privativo de madeira do chalé do Bananal Camp" loading="lazy" /></div></div></section>

      <section id="refeicoes" className="section-camp container-camp"><div className="photo-story"><img src={meals.url} alt="Mesa de café da manhã preparada na pousada com frutas e alimentos variados" loading="lazy" /><div><div className="eyebrow section-eyebrow">À mesa, como em casa</div><h2 className="section-title">Sabores que<br /><em>também acolhem.</em></h2><div className="editorial-copy"><p>Uma pausa para compartilhar as histórias do dia e aproveitar a hospitalidade da pousada.</p><p><strong>Café da manhã, almoço e jantar</strong> estão incluídos no pacote. Da primeira refeição à última conversa à mesa, você só precisa aproveitar.</p></div></div></div></section>

      <section id="embarcacoes" className="section-camp section-rule container-camp"><div className="photo-story reverse"><div><div className="eyebrow section-eyebrow">Prontos para o próximo arremesso</div><h2 className="section-title">O rio é o caminho.<br /><em>A pesca, o destino.</em></h2><div className="editorial-copy"><p>Barcos plataformados com motor, bancos giratórios e espaço para a pescaria. A plataforma proporciona estabilidade e conforto durante o dia nas águas.</p><p>Combustível e acompanhamento dos guias locais já fazem parte do seu pacote.</p></div></div><img className="boat-image" src={boat.url} alt="Barcos plataformados do Bananal Camp com motor e bancos giratórios" loading="lazy" /></div></section>

      <section id="levar" className="section-camp section-rule container-camp"><div className="packing-layout"><div><div className="eyebrow section-eyebrow">Na sua bagagem</div><h2 className="section-title">Leve o essencial.<br /><em>Volte com histórias.</em></h2><p className="editorial-copy mt-6">Prepare-se para dias ao ar livre e para o clima da Ilha do Bananal.</p></div><ul className="packing-list">{[[Droplets, 'Higiene pessoal'], [Sun, 'Protetor solar'], [Bug, 'Repelente'], [Shirt, 'Roupas leves e proteção solar'], [Fish, 'Equipamentos de pesca'], [Backpack, 'Itens pessoais']].map(([Icon, text]) => { const ItemIcon = Icon as typeof Droplets; return <li key={String(text)}><ItemIcon />{String(text)}</li>; })}</ul></div><div id="guias" className="guides-copy editorial-intro"><div><div className="eyebrow section-eyebrow">Quem conhece estas águas</div><h2 className="section-title">Guias locais.<br /><em>Conhecimento de perto.</em></h2></div><div className="editorial-copy"><p>Os guias locais acompanham a pescaria e conhecem os pontos de pesca da região. Um olhar atento ao ambiente e a experiência de quem tem essas águas como parte do dia a dia.</p><p>Da escolha do ponto ao próximo arremesso, você conta com o acompanhamento da equipe.</p></div></div></section>

      <section id="pacote" className="section-camp package-band"><div className="container-camp"><div className="package-heading"><div><div className="eyebrow section-eyebrow">A sua próxima pescaria</div><h2 className="section-title">4 dias de pesca.<br /><em>5 noites de Bananal Camp.</em></h2></div><Button asChild className="camp-cta"><a href="#datas">Consulte datas <ArrowRight /></a></Button></div><div className="package-grid"><div><h3>O que está incluído</h3><ul className="package-list">{included.map(text => <li key={text}><Check />{text}</li>)}</ul></div><div><h3>Despesas à parte</h3><ul className="package-list">{excluded.map(text => <li key={text}><Minus />{text}</li>)}</ul></div><div className="schedule"><h3>Os seus dias por aqui</h3>{schedule.map(item => <div key={item.day}><strong>{item.day}</strong><p>{item.activity}</p></div>)}</div></div><p className="package-note">Ponto de encontro em Barreira da Cruz–TO, onde começa o traslado incluído até o Bananal Camp. Traslado de ida e volta saindo de Palmas sob consulta. A licença de pesca é de responsabilidade do visitante.</p></div></section>

      <section id="datas" className="section-camp container-camp"><div className="booking-heading"><div className="eyebrow">Junho a outubro · Temporada 2027</div><h2 className="section-title">Qual vai ser a sua<br /><em>semana no Bananal?</em></h2><p>Escolha uma semana para consultar a disponibilidade pelo WhatsApp.</p></div><div className="months" role="tablist" aria-label="Meses da temporada">{months.map(item => <Button key={item} variant="ghost" role="tab" aria-selected={month === item} className="month-button" onClick={() => { setMonth(item); setWeek(null); setContactPending(false); }}>{item}</Button>)}</div><div className="weeks" aria-label={`Semanas de ${month}`}>{weeks.map(item => <Button key={item} variant="ghost" className="week-button" aria-pressed={week === item} onClick={() => { setWeek(item); setContactPending(false); }}>{item}ª semana<small>{month} · 2027</small></Button>)}</div><div className="booking-bottom"><p className="selection-summary">{week ? <><CalendarDays size={17} className="inline mr-2" /><strong>{week}ª semana de {month.toLowerCase()} de 2027</strong></> : 'Uma pescaria inesquecível começa com uma escolha.'}</p><Button className="camp-cta" disabled={week === null} onClick={() => { if (week === null) return; const message = consultationMessage(month, week); if (message) openWhatsApp(message); }}>Continuar no WhatsApp <MessageCircle /></Button></div><p className="booking-fine">A equipe confirma as datas exatas, a disponibilidade e a reserva durante o atendimento. A seleção de uma semana não garante uma reserva.</p>{contactPending && <div className="contact-notice" role="status">O contato oficial está aguardando confirmação. Sua escolha: {week ? `${week}ª semana de ${month.toLowerCase()} de 2027` : 'temporada 2027'}.</div>}</section>
    </main>

    <footer className="camp-footer"><div className="container-camp"><div className="footer-main"><a href="#inicio" aria-label="Bananal Camp — início"><img src={logo.url} className="logo" alt="Bananal Camp" loading="lazy" /></a><div><div className="eyebrow">Eco pousada de pesca esportiva</div><p>Ilha do Bananal · Tocantins · Brasil</p><p className="eyebrow">-10.587418, -50.256313</p></div><a className="text-link" href="#datas">Sua próxima pescaria <ArrowRight /></a></div><div className="footer-bottom"><span>© Bananal Camp 2027. Todos os direitos reservados.</span><span>Natureza. Pesca. Histórias.</span></div></div></footer>
    <div className="floating-controls">{showTop && <Button variant="ghost" size="icon" className="floating-button top-button" aria-label="Voltar ao topo" title="Voltar ao topo" onClick={() => document.getElementById('inicio')?.scrollIntoView()}><ArrowUp /></Button>}<Button variant="ghost" size="icon" className="floating-button whatsapp-button" aria-label="Conversar pelo WhatsApp" title="Conversar pelo WhatsApp" onClick={() => openWhatsApp('Olá! Tenho interesse na temporada de pesca de junho a outubro de 2027 no Bananal Camp. Pode me informar os detalhes?')}><MessageCircle /></Button></div>
    {menuOpen && <div className="nav-overlay" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu de navegação"><div className="container-camp"><div className="nav-top"><a href="#inicio" aria-label="Bananal Camp — início" onClick={() => setMenuOpen(false)}><img className="logo" src={logo.url} alt="Bananal Camp" /></a><Button variant="ghost" className="menu-trigger" aria-label="Fechar menu" onClick={() => { setMenuOpen(false); triggerRef.current?.focus(); }}>FECHAR <X /></Button></div><nav className="nav-links">{navigation.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>{String(index + 1).padStart(2, '0')}</small>{label}</a>)}</nav><p className="eyebrow pb-10">Bananal Camp · Ilha do Bananal · Temporada 2027</p></div></div>}
  </>;
}
