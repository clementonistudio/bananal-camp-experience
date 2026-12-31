import { useTranslation, LanguageProvider, weekLabel } from '@/lib/language';
import { LanguageSelector } from '@/components/language-selector';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ArrowRight, ArrowUp, Menu, X, MapPin, Check, Minus, BedDouble, Wind, ShowerHead, Sun, Bug, Shirt, Backpack, Fish, Droplets, CalendarDays, Instagram, Facebook, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CampGallery } from '@/components/camp-gallery';
import { CampVideo } from '@/components/camp-video';
import { CampMap } from '@/components/camp-map';
import { CatchReleaseIcon } from '@/components/catch-release-icon';
import { announcement, months, weeks, consultationMessage, whatsappUrl, shouldShowAnnouncement, schedule } from '@/lib/camp';
import { CampSpecies } from '@/components/camp-species';
import logo from '@/assets/logo-bananal-camp.png.asset.json';

function assetUrl(asset: { project_id: string; url: string }) {
  return import.meta.env.MODE === 'pages' || import.meta.env.DEV
    ? `https://id-preview--${asset.project_id}.lovable.app${asset.url}`
    : asset.url;
}

const shareUrl = import.meta.env.MODE === 'pages'
  ? 'https://clementonistudio.github.io/bananal-camp-experience/'
  : 'https://www.bananalcamp.com.br/';
const shareImage = `${shareUrl}galerias/acomodacoes/IG-DMDsCKJMi4w-08.jpg`;
const shareTitle = 'Eco Pousada Bananal Camp - Temporada de Pesca 2027 Aberta';
const shareDescription = 'De junho a outubro, desfrute de uma aventura única de pesca na maior ilha fluvial do mundo!';
const shareImageAlt = 'Chalé de madeira do Bananal Camp entre árvores';
const heroAlt = 'Vista aérea do píer e dos barcos do Bananal Camp junto à mata e às águas da Ilha do Bananal';
const experienceMedia = `${import.meta.env.BASE_URL}galerias/experiencia/`;
const accommodationMedia = `${import.meta.env.BASE_URL}galerias/acomodacoes/`;
const mealsMedia = `${import.meta.env.BASE_URL}galerias/alimentacao/`;
const boatsMedia = `${import.meta.env.BASE_URL}galerias/embarcacoes/`;
const heroMedia = `${import.meta.env.BASE_URL}galerias/hero/`;
const experienceGallery = [
  { src: `${experienceMedia}pescaria-lagos-bananalcamp-preview.mp4`, poster: `${experienceMedia}pescaria-lagos-bananalcamp-poster.jpg`, label: 'Pescaria nos lagos da Ilha do Bananal', video: true, previewVolume: 0.3 },
  { src: `${experienceMedia}paisagem-ilha-bananal-preview.mp4`, poster: `${experienceMedia}paisagem-ilha-bananal-poster.jpg`, label: 'Paisagem da Ilha do Bananal', video: true },
  { src: `${experienceMedia}pescaria-bananalcamp-preview.mp4`, poster: `${experienceMedia}pescaria-bananalcamp-poster.jpg`, label: 'Pescaria no Bananal Camp', video: true },
  { src: `${experienceMedia}experiencia-pousada-bananalcamp-preview.mp4`, poster: `${experienceMedia}experiencia-pousada-bananalcamp-poster.jpg`, label: 'Experiência no Bananal Camp', video: true },
  { src: `${experienceMedia}experiencia-pesca-bananalcamp-preview.mp4`, poster: `${experienceMedia}experiencia-pesca-bananalcamp-poster.jpg`, label: 'Experiência de pesca no Bananal Camp', video: true },
  { src: `${experienceMedia}pesca-ilha-bananal.mp4`, poster: `${experienceMedia}pesca-ilha-bananal-poster.jpg`, label: 'Pesca na Ilha do Bananal', video: true },
  { src: `${experienceMedia}pescaria-ilha-bananal.mp4`, poster: `${experienceMedia}pescaria-ilha-bananal-poster.jpg`, label: 'Pescaria na Ilha do Bananal', video: true },
  { src: `${experienceMedia}natureza-ilha-bananal.mp4`, poster: `${experienceMedia}natureza-ilha-bananal-poster.jpg`, label: 'Natureza da Ilha do Bananal', video: true },
  { src: `${experienceMedia}IG-DMJS7Ycyqxs.mp4`, poster: `${experienceMedia}IG-DMJS7Ycyqxs-poster.jpg`, label: 'Pesca esportiva no Bananal Camp', video: true },
  { src: `${experienceMedia}vida-pousada-bananalcamp.mp4`, poster: `${experienceMedia}vida-pousada-bananalcamp-poster.jpg`, label: 'Vida no Bananal Camp', video: true },
  { src: `${experienceMedia}pesca-esportiva-bananalcamp.mp4`, poster: `${experienceMedia}pesca-esportiva-bananalcamp-poster.jpg`, label: 'Pesca esportiva no Bananal Camp', video: true },
  { src: `${experienceMedia}rio-natureza-ilha-bananal-preview.mp4`, poster: `${experienceMedia}rio-natureza-ilha-bananal-poster.jpg`, label: 'Rio e natureza da Ilha do Bananal', video: true },
  { src: `${experienceMedia}momentos-pescaria-bananalcamp.mp4`, poster: `${experienceMedia}momentos-pescaria-bananalcamp-poster.jpg`, label: 'Momentos de pescaria no Bananal Camp', video: true },
  { src: `${experienceMedia}experiencia-pesca-esportiva-bananalcamp.mp4`, poster: `${experienceMedia}experiencia-pesca-esportiva-bananalcamp-poster.jpg`, label: 'Experiência de pesca esportiva', video: true },
  { src: `${experienceMedia}paisagem-bananalcamp-preview.mp4`, poster: `${experienceMedia}paisagem-bananalcamp-poster.jpg`, label: 'Paisagem do Bananal Camp', video: true },
];
const accommodationGallery = [{ src: `${accommodationMedia}chale-pousada-bananalcamp-preview-v2.mp4`, poster: `${accommodationMedia}chale-pousada-bananalcamp-poster.jpg`, label: 'Chalé da pousada Bananal Camp', video: true }];
const mealsGallery = [{ src: `${mealsMedia}refeicoes-bananalcamp-preview-v2.mp4`, poster: `${mealsMedia}refeicoes-bananalcamp-poster.jpg`, label: 'Refeições no Bananal Camp', video: true }];
const boatsGallery = [{ src: `${boatsMedia}embarcacoes-bananalcamp-preview-v4.mp4`, poster: `${boatsMedia}embarcacoes-bananalcamp-poster.jpg`, label: 'Embarcações do Bananal Camp', video: true }];

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Bananal Camp | Pesca esportiva na Ilha do Bananal — Temporada 2027' },
    { name: 'description', content: 'Viva 4 dias de pesca e 5 noites no Bananal Camp, na Ilha do Bananal, Tocantins. Conheça a eco pousada e consulte a temporada de junho a outubro de 2027.' },
    { property: 'og:title', content: shareTitle },
    { property: 'og:description', content: shareDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: shareUrl },
    { property: 'og:image', content: shareImage },
    { property: 'og:image:type', content: 'image/jpeg' },
    { property: 'og:image:width', content: '1440' },
    { property: 'og:image:height', content: '1800' },
    { property: 'og:image:alt', content: shareImageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: shareTitle },
    { name: 'twitter:description', content: shareDescription },
    { name: 'twitter:image', content: shareImage },
    { name: 'twitter:image:alt', content: shareImageAlt },
  ] }),
  component: CampPage,
});

const navigation = [ ['experiencia', 'A experiência'], ['localizacao', 'Localização'], ['especies', 'Espécies'], ['pousada', 'A pousada'], ['refeicoes', 'Refeições'], ['embarcacoes', 'Embarcações'], ['levar', 'O que levar'], ['guias', 'Guias locais'], ['pacote', 'O pacote'], ['datas', 'Consulte datas'] ] as const;
const included = [
  'Chalé com ar-condicionado e chuveiro elétrico',
  'Café da manhã, almoço e jantar',
  'Traslado de Barreira da Cruz ao Bananal Camp',
  'Pesca das 7h às 12h e das 13h às 18h',
  'Barcos plataformados e combustível',
  'Guias locais',
  'Água mineral com e sem gás',
  'Cerveja (podendo escolher 2 marcas)',
  'Refrigerante',
];
const excluded = [
  'Deslocamento aéreo, terrestre ou fluvial até Barreira da Cruz–TO',
  'Equipamentos de pesca e outros itens pessoais, como produtos de higiene pessoal',
  'Licença de pesca',
  'Bebidas destiladas',
  'Gorjetas (opcionais e a critério do visitante)',
];
const revealContent = [
  '.eyebrow', '.section-title', '.editorial-copy', '.camp-gallery', '.species-list',
  '.species-gallery', '.route-stops', '.location-maps-link', '.packing-list',
  '.package-grid > *', '.package-note', '.package-transfer-note',
  '.booking-heading > p', '.months', '.weeks', '.booking-bottom', '.booking-fine',
].join(', ');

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

function CampPage() { return <LanguageProvider><Index /></LanguageProvider>; }

function Index() {
  const { t, language } = useTranslation();
  const packageCta = (
    <Button asChild className="camp-cta">
      <a href={whatsappUrl(t("Olá, gostaria de saber mais sobre as datas de pesca esportiva de 2027!"))} target="_blank" rel="noopener noreferrer">
        {t("Consulte datas pelo WhatsApp")}<ArrowRight />
      </a>
    </Button>
  );
  const [showNotice, setShowNotice] = useState(announcement.active);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [month, setMonth] = useState<string>('Junho');
  const [week, setWeek] = useState<number | null>(null);
  const bookingMessage = week === null ? null : language === 'BR' ? consultationMessage(month, week) : language === 'EN'
    ? `Hello! I'm interested in week ${week} of ${t(month)} 2027 at Bananal Camp. Could you confirm availability and send me the package details?`
    : `¡Hola! Me interesa la semana ${week} de ${t(month).toLowerCase()} de 2027 en Bananal Camp. ¿Podrían confirmar la disponibilidad y enviarme los detalles del paquete?`;
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const stories = main.querySelectorAll<HTMLElement>('.photo-story');
    let scroll: Lenis | undefined;

    function updateParallax() {
      const viewport = window.innerHeight;
      stories.forEach(story => {
        const { top, height } = story.getBoundingClientRect();
        const remaining = Math.min(1, Math.max(0, (top + height) / (viewport + height)));
        story.style.setProperty('--photo-parallax', String(remaining));
      });
    }

    function stopMotion() {
      scroll?.destroy();
      scroll = undefined;
      window.removeEventListener('resize', updateParallax);
      stories.forEach(story => story.style.removeProperty('--photo-parallax'));
    }

    function configureMotion() {
      if (scroll) return;

      scroll = new Lenis({
        autoRaf: true,
        duration: 0.8,
        syncTouch: false,
        prevent: element => element.matches('.nav-overlay, dialog'),
      });
      scroll.on('scroll', updateParallax);
      window.addEventListener('resize', updateParallax);
      updateParallax();
    }

    configureMotion();
    return () => {
      stopMotion();
    };
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

    main.classList.add('reveal-enabled');

    const sections = main.querySelectorAll(':scope > .section-camp:not(#levar), #levar > .packing-layout, #guias');
    const delays = new Map<Element, number>();
    const animations = new Map<Element, Animation>();

    function resetReveal(target: Element) {
      animations.get(target)?.cancel();
      animations.delete(target);
      target.classList.add('section-reveal-pending');
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) {
          // The entrance animation can temporarily move the target below the viewport.
          if (!animations.has(target) || boundingClientRect.bottom <= 0) resetReveal(target);
          continue;
        }

        if (!target.classList.contains('section-reveal-pending')) continue;
        target.classList.remove('section-reveal-pending');
        if (!target.matches(':focus-within')) {
          const animation = target.animate(
            [{ opacity: 0, translate: '0 50px' }, { opacity: 1, translate: '0 0' }],
            { duration: 850, easing: 'ease-out', delay: delays.get(target) ?? 0, fill: 'backwards' },
          );
          animations.set(target, animation);
          animation.onfinish = () => {
            if (animations.get(target) !== animation) return;
            animations.delete(target);
            const { top, bottom } = target.getBoundingClientRect();
            if (bottom < 0 || top > document.documentElement.clientHeight) resetReveal(target);
          };
        }
      }
    });

    sections.forEach(section => {
      const content = Array.from(section.querySelectorAll(revealContent))
        .filter(item => !item.parentElement?.closest(revealContent));
      content.forEach((item, index) => {
        delays.set(item, Math.min(index, 3) * 160);
        item.classList.add('section-reveal-pending');
        observer.observe(item);
      });
    });
    return () => {
      main.classList.remove('reveal-enabled');
      observer.disconnect();
      delays.forEach((_, item) => item.classList.remove('section-reveal-pending'));
      animations.forEach(animation => animation.cancel());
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
    {showNotice && <div className="announcement"><p>{t(announcement.text)}{' '}<a href="#datas">{t("Clique aqui")}</a>{t(".")}</p><Button variant="ghost" size="icon" className="announcement-close" onClick={closeNotice} aria-label={t("Fechar aviso")}><X /></Button></div>}
    <header className="camp-header" id="inicio"><div className="container-camp"><a href="#inicio" aria-label={t("Bananal Camp — início")}><img className="logo" src={assetUrl(logo)} alt={t("Bananal Camp")} /></a><div className="header-actions"><LanguageSelector /><Button ref={triggerRef} variant="ghost" className="menu-trigger" aria-label={t("Abrir menu")} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>{t("MENU ")}<Menu /></Button></div></div></header>
    <main ref={mainRef}>
      <section className="hero-camp" aria-label={t("Bananal Camp — temporada 2027")}>
        <CampVideo className="hero-photo hero-video hero-video-desktop" src={`${heroMedia}video-hero-720p-v12.mp4`} poster={`${heroMedia}video-hero-720p-poster.jpg`} autoPlay muted loop playsInline preload="auto" aria-label={t(heroAlt)} />
        <CampVideo className="hero-photo hero-video hero-video-mobile" src={`${heroMedia}video-hero-480p-v12.mp4`} poster={`${heroMedia}video-hero-480p-poster.jpg`} autoPlay muted loop playsInline preload="auto" aria-label={t(heroAlt)} />
        <div className="container-camp hero-inner"><div className="eyebrow hero-coordinates"><MapPin /> {t(" -10.587418, -50.256313")}</div><h1>{t("TEMPORADA 2027")}<br /><em>{t("Reservas abertas (Junho a Outubro)")}</em></h1><h2>{t("Ilha do Bananal — Tocantins")}</h2><p>{t("A maior ilha fluvial do mundo.")}</p><Button asChild className="camp-cta hero-cta"><a href={whatsappUrl(language === 'BR' ? undefined : t("Olá, gostaria de saber mais sobre as datas de pesca esportiva de 2027!"))} target="_blank" rel="noopener noreferrer">{t("Fale pelo WhatsApp ")}<ArrowRight /></a></Button></div>

      </section>

      <section id="experiencia" className="section-camp container-camp">
        <div className="editorial-intro"><div><div className="eyebrow section-eyebrow">{t("Bem-vindo ao Bananal Camp")}</div><h2 className="section-title">{t("O extraordinário")}<br />{t("está na ")}<em>{t("natureza.")}</em></h2></div><div className="editorial-copy"><p>{t("Há lugares onde o tempo passa diferente. Na Ilha do Bananal, os dias começam junto às águas, seguem entre arremessos e terminam com a tranquilidade de estar longe da rotina.")}</p><p>{t("Pesca esportiva, hospitalidade e uma conexão genuína com a maior ilha fluvial do mundo. ")}<em>{t("Esse é o Bananal Camp.")}</em></p></div></div>
        <CampGallery label={t("Galeria da experiência")} items={experienceGallery} />
      </section>

      <section id="localizacao" className="section-camp section-rule location-section"><div className="container-camp location-grid"><div className="location-map"><CampMap /></div><div className="location-copy"><div className="eyebrow section-eyebrow">{t("Um destino singular")}</div><h2 className="section-title">{t("No coração")}<br />{t("da ")}<em>{t("Ilha do Bananal.")}</em></h2><div className="editorial-copy mt-6"><p>{t("Em Tocantins, entre águas e mata, a viagem já faz parte da experiência.")}</p><p>{t("São aproximadamente ")}<strong>{t("285 km desde Palmas")}</strong>{t(": cerca de 200 km até Lagoa da Confusão, 45 km até a Barreira da Cruz, atravessia de balsa pelo rio Javaés, e mais 40 km de estrada de terra até a Eco Pousada Bananal Camp.")}</p></div><div className="route-stops"><span>{t("Palmas")}<br />{t("Tocantins")}<small>{t("Ponto de partida")}</small></span><ArrowRight /><span>{t("Lagoa da")}<br />{t("Confusão")}<small>{t("≈ 200 km")}</small></span><ArrowRight /><span>{t("Barreira")}<br />{t("da Cruz")}<small>{t("≈ 45 km")}</small></span><ArrowRight /><span>{t("Travessia")}<br />{t("de balsa")}<small>{t("Rio Javaés")}</small></span><ArrowRight /><span>{t("Bananal")}<br />{t("Camp")}<small>{t("≈ 40 km de terra")}</small></span></div><a className="text-link location-maps-link" href="https://maps.app.goo.gl/dNzJYbsxk3c4mnqk7" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> {t(" Veja no Google Maps")}</a></div></div></section>

      <section id="especies" className="section-camp section-rule container-camp"><CampSpecies /></section>

      <section id="pousada" className="section-camp stay-band"><div className="container-camp photo-story reverse"><div><div className="eyebrow section-eyebrow">{t("Seu refúgio entre pescarias")}</div><h2 className="section-title">{t("Rústica na essência.")}<br /><em>{t("Acolhedora por natureza.")}</em></h2><div className="editorial-copy"><p>{t("Depois de um dia nas águas, é hora de descansar. Os chalés de madeira aproximam você do ambiente natural, com o conforto que faz diferença na sua estadia.")}</p><div className="amenities"><span><BedDouble /> {t(" Cama box")}</span><span><Wind /> {t(" Ar-condicionado")}</span><span><ShowerHead /> {t(" Chuveiro elétrico")}</span></div></div></div><div className="accommodation-gallery"><CampGallery label={t("Vídeo das acomodações")} items={accommodationGallery} /></div></div></section>

      <section id="refeicoes" className="section-camp container-camp"><div className="photo-story"><div className="accommodation-gallery"><CampGallery label={t("Vídeo da alimentação")} items={mealsGallery} /></div><div><div className="eyebrow section-eyebrow">{t("À mesa, como em casa")}</div><h2 className="section-title">{t("Sabores regionais que")}<br /><em>{t("também acolhem.")}</em></h2><div className="editorial-copy"><p>{t("Uma pausa para compartilhar as histórias do dia e aproveitar a hospitalidade da pousada.")}</p><p><strong>{t("Café da manhã, almoço e jantar")}</strong> {t(" com ")}<strong>{t("pratos típicos regionais")}</strong> {t(" estão incluídos no pacote. Da primeira refeição à última conversa à mesa, você só precisa aproveitar.")}</p></div></div></div></section>

      <section id="embarcacoes" className="section-camp section-rule boats-band"><div className="container-camp photo-story reverse"><div><div className="eyebrow section-eyebrow">{t("Prontos para o próximo arremesso")}</div><h2 className="section-title">{t("CADA GRANDE PESCARIA")}<br /><em><strong>{t("COMEÇA A BORDO.")}</strong></em></h2><div className="editorial-copy"><p>{t("Barcos plataformados com motor de popa 18 HP, oferecendo mais espaço para pescaria, bancos giratórios e motor elétrico. A plataforma proporciona estabilidade e conforto durante o dia nas águas.")}</p><p>{t("Combustível e acompanhamento dos guias locais já fazem parte do seu pacote.")}</p></div></div><div className="accommodation-gallery"><CampGallery label={t("Vídeo das embarcações")} items={boatsGallery} /></div></div></section>

      <section id="levar" className="section-camp section-rule container-camp"><div className="packing-layout"><div><div className="eyebrow section-eyebrow">{t("Na sua bagagem")}</div><h2 className="section-title">{t("Leve o essencial.")}<br /><em>{t("Volte com histórias.")}</em></h2><p className="editorial-copy mt-6">{t("Prepare-se para dias ao ar livre e para o clima da Ilha do Bananal.")}</p></div><ul className="packing-list">{[[Droplets, t('Higiene pessoal')], [Sun, t('Protetor solar')], [Bug, t('Repelente')], [Shirt, t('Roupas leves com proteção solar')], [Fish, t('Equipamentos de pesca')], [Backpack, t('Itens pessoais')]].map(([Icon, text]) => { const ItemIcon = Icon as typeof Droplets; return <li key={String(text)}><ItemIcon />{t(String(text))}</li>; })}</ul></div><div id="guias" className="guides-copy editorial-intro"><div><div className="eyebrow section-eyebrow">{t("Quem conhece estas águas")}</div><h2 className="section-title">{t("Guias nativos.")}<br /><em>{t("Conhecimento de perto.")}</em></h2></div><div className="editorial-copy"><p>{t("Os ")}<strong>{t("guias locais indígenas")}</strong>{t(", acompanham a pescaria e conhecem os pontos de pesca da região. Um olhar atento ao ambiente e a experiência de quem tem essas águas como parte do dia a dia.")}</p><p>{t("Da escolha do ponto ao próximo arremesso, você conta com o acompanhamento da equipe.")}</p></div></div></section>

      <section id="pacote" className="section-camp package-band">
        <div className="container-camp">
          <div className="package-heading">
            <div className="eyebrow section-eyebrow">{t("A sua próxima pescaria")}</div>
            <h2 className="section-title">{t("4 dias de pesca.")}<br /><em>{t("5 noites de Bananal Camp.")}</em></h2>
            <p className="package-note">
              <MapPin aria-hidden="true" />
              <span>{t("Ponto de encontro em Barreira da Cruz–TO, onde começa o traslado incluído até o Bananal Camp.")}</span>
            </p>
          </div>
          <div className="package-grid">
            <div>
              <h3>{t("O que está incluído")}</h3>
              <ul className="package-list">{included.map(text => <li key={text}><Check />{t(text)}</li>)}</ul>

            </div>
            <div>
              <h3>{t("Despesas à parte")}</h3>
              <ul className="package-list">{excluded.map(text => <li key={text}><Minus /><span>{t(text)}{text === 'Licença de pesca' && <> {t(" - ")}<a className="text-primary underline underline-offset-4 hover:opacity-80" href="https://www.gov.br/pt-br/servicos/solicitar-licenca-de-pescador-amador-ou-esportivoo" target="_blank" rel="noopener noreferrer">{t("Solicite a sua aqui")}</a></>}</span></li>)}</ul>
              <p className="package-transfer-note"><strong>{t("Observação:")}</strong> {t(" temos a opção de transfer saindo de Palmas, ida e volta, sob consulta.")}</p>
            </div>
            <div className="schedule">
              <h3>{t("Os seus dias por aqui")}</h3>
              {schedule.map(item => <div key={item.day}><strong>{t(item.day)}</strong><p>{t(item.activity)}</p></div>)}
            </div>
            <div className="package-cta-desktop">{packageCta}</div>
            <div className="catch-release-notice catch-release-desktop"><CatchReleaseIcon /><p>{t("Nossa Operação é 100 % proibido a matança de qualquer peixe, sendo estritamente pescaria apenas esportiva (Pesque e solte)")}</p></div>
          </div>
          <div className="package-cta-mobile">{packageCta}</div><div className="catch-release-notice catch-release-mobile"><CatchReleaseIcon /><p>{t("Nossa Operação é 100 % proibido a matança de qualquer peixe, sendo estritamente pescaria apenas esportiva (Pesque e solte)")}</p></div>
        </div>
      </section>

      <aside className="fishing-license-banner" aria-label={t("Licença de pesca")}>
        <img className="fishing-license-background" src={`${import.meta.env.BASE_URL}padrao-peixes-licenca.png`} alt="" loading="lazy" />
        <div className="container-camp fishing-license-content">
          <p>{t("Tire ou renove sua licença de pesca")}</p>
          <a className="fishing-license-cta" href="https://www.gov.br/pt-br/servicos/solicitar-licenca-de-pescador-amador-ou-esportivoo" target="_blank" rel="noopener noreferrer">{t("Solicitar ")}<ArrowRight aria-hidden="true" /></a>
        </div>
      </aside>
      <section id="datas" className="section-camp container-camp"><div className="booking-heading"><div className="eyebrow">{t("Junho a outubro · Temporada 2027")}</div><h2 className="section-title">{t("QUAL VAI SER A SUA")}<br /><em>{t("SEMANA AQUI NO BANANAL CAMP?")}</em></h2><p>{t("Escolha uma semana que você tenha interesse. Não é uma reserva.")}</p></div><div className="months" role="tablist" aria-label={t("Meses da temporada")}>{months.map(item => <Button key={item} variant="ghost" role="tab" aria-selected={month === item} className="month-button" onClick={() => { setMonth(item); setWeek(null); }}>{t(item)}</Button>)}</div><div className="weeks" aria-label={t(`Semanas de ${month}`)}>{weeks.map(item => <Button key={item} variant="ghost" className="week-button" aria-pressed={week === item} onClick={() => setWeek(item)}>{weekLabel(language, item)}<small>{t(month)} {t(" · 2027")}</small></Button>)}</div><div className="booking-bottom"><p className="selection-summary">{week ? <><CalendarDays size={17} className="inline mr-2" /><strong>{weekLabel(language, week, month)}</strong></> : t('Uma pescaria inesquecível começa com uma escolha.')}</p><Button asChild className="camp-cta"><a href={whatsappUrl(bookingMessage ?? undefined)} target="_blank" rel="noopener noreferrer">{t("Continuar no WhatsApp ")}<WhatsAppIcon /></a></Button></div><p className="booking-fine">{t("A equipe confirma as datas exatas, a disponibilidade e a reserva durante o atendimento. A seleção de uma semana não garante uma reserva.")}</p></section>
    </main>

    <footer className="camp-footer"><div className="container-camp"><div className="footer-main"><a href="#inicio" aria-label={t("Bananal Camp — início")}><img src={assetUrl(logo)} className="logo" alt={t("Bananal Camp")} loading="lazy" /></a><div><div className="eyebrow">{t("Eco pousada de pesca esportiva")}</div><p>{t("Ilha do Bananal · Tocantins · Brasil")}</p><p className="eyebrow">{t("-10.587418, -50.256313")}</p></div><div className="footer-socials" aria-label={t("Redes sociais")}><a href="https://www.instagram.com/bananalcamp/" target="_blank" rel="noopener noreferrer" aria-label={t("Instagram")}><Instagram size={20} /></a><a href="https://www.facebook.com/bananalcamp" target="_blank" rel="noopener noreferrer" aria-label={t("Facebook")}><Facebook size={20} /></a><a href="https://www.youtube.com/@BananalCamp" target="_blank" rel="noopener noreferrer" aria-label={t("YouTube")}><Youtube size={20} /></a><a href="https://www.tiktok.com/@bananalcamp" target="_blank" rel="noopener noreferrer" aria-label={t("TikTok")}><TikTokIcon /></a></div></div><div className="footer-bottom"><span>{t("© Bananal Camp 2027. Todos os direitos reservados.")}</span><span className="footer-credit">{t("Natureza. Pesca. Histórias. ")}<a href="https://www.instagram.com/clementonistudio/" target="_blank" rel="noopener noreferrer">{t("Clementoni Studio")}</a></span></div></div></footer>
    <div className="floating-controls">{showTop && <Button variant="ghost" size="icon" className="floating-button top-button" aria-label={t("Voltar ao topo")} title={t("Voltar ao topo")} onClick={() => document.getElementById('inicio')?.scrollIntoView()}><ArrowUp /></Button>}<Button asChild variant="ghost" size="icon" className="floating-button whatsapp-button"><a href={whatsappUrl(language === 'BR' ? undefined : t("Olá, gostaria de saber mais sobre as datas de pesca esportiva de 2027!"))} target="_blank" rel="noopener noreferrer" aria-label={t("Conversar pelo WhatsApp")} title={t("Conversar pelo WhatsApp")}><WhatsAppIcon /></a></Button></div>
    {menuOpen && <div className="nav-overlay" ref={menuRef} role="dialog" aria-modal="true" aria-label={t("Menu de navegação")} onClick={event => {
      if (event.target === event.currentTarget) {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }}><div className="container-camp"><div className="nav-top"><a href="#inicio" aria-label={t("Bananal Camp — início")} onClick={() => setMenuOpen(false)}><img className="logo" src={assetUrl(logo)} alt={t("Bananal Camp")} /></a><Button variant="ghost" className="menu-trigger" aria-label={t("Fechar menu")} onClick={() => { setMenuOpen(false); triggerRef.current?.focus(); }}>{t("FECHAR ")}<X /></Button></div><nav className="nav-links">{navigation.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>{String(index + 1).padStart(2, '0')}</small>{t(label)}</a>)}</nav><p className="eyebrow pb-10">{t("Bananal Camp · Ilha do Bananal · Temporada 2027")}</p></div></div>}
  </>;
}
