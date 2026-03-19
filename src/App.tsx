import React, { useState, useEffect } from 'react';
import { 
  Waves, 
  MapPin, 
  Clock, 
  Accessibility, 
  Music, 
  Calendar, 
  Utensils, 
  Coffee, 
  GlassWater, 
  Instagram, 
  Facebook, 
  Menu as MenuIcon, 
  X,
  ChevronRight,
  Heart,
  Users,
  Anchor,
  Compass,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import c1 from './img/c1.png';
import c3 from './img/c3.png';
import c5 from './img/c5.png';
import c6 from './img/c6.png';
import c7 from './img/c7.png';
import p5 from './img/p5.png';
import p7 from './img/p7.png';
import p8 from './img/p8.png';
import costaInLogo from './img/costaInLogo.svg';
import { CostaNeonBackground } from './components/CostaNeonBackground';

function SuaPagina() {
  return (
    <section className="h-screen w-full">
      <CostaNeonBackground 
        textLeft="COSTA" 
        textRight="IN" 
      />
    </section>
  );
}

// Custom Sea Icons (SVG components)
const ShellIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2z" />
    <path d="M12 22s-4-5-4-10 4-10 4-10 4 5 4 10-4 10-4 10z" />
    <path d="M2 12h20" />
  </svg>
);

const StarfishIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

type Language = 'pt' | 'en';

const translations = {
  pt: {
    nav: {
      space: 'O Espaço',
      events: 'Eventos',
      menu: 'Menu',
      location: 'Localização',
      book: 'Reservar',
      bookNow: 'Reservar Agora'
    },
    hero: {
      badge: 'Pé na areia, alma no mar',
      title: 'Onde o Sol se põe',
      titleItalic: 'com estilo.',
      desc: 'Bar e Restaurante no Paredão da Costa de Caparica. Esplanada privada, ambiente acolhedor e as melhores festas da região.',
      viewMenu: 'Ver Menu',
      events: 'Eventos'
    },
    features: {
      welcome: 'Bem-vindo ao Costa In',
      title: 'Um refúgio de design',
      titleLine2: 'à beira-mar.',
      desc: 'O Costa In combina a rusticidade da madeira clara com a elegância do cobre e o frescor das plantas naturais. Um ambiente moderno, iluminado por néons suaves, perfeito para relaxar no Paredão da Caparica.',
      f1: 'Esplanada Privada',
      f1Desc: 'Localizada diretamente no Paredão, com vista privilegiada para o Atlântico.',
      f2: 'Acessibilidade Total',
      f2Desc: 'Espaço adaptado com rampas e WC para pessoas com mobilidade reduzida.',
      f3: 'Horário Alargado',
      f3Desc: 'Abertos diariamente das 10h às 22h. Do pequeno-almoço ao jantar.',
      f4: 'Eventos à Medida',
      f4Desc: 'Organizamos aniversários, casamentos e eventos corporativos inesquecíveis.',
      vibe: 'Cobre, Madeira & Plantas'
    },
    events: {
      title: 'A Nossa Agenda',
      desc: 'No Costa In, a diversão não tem estação. Do agito do verão ao aconchego do inverno.',
      summer: 'Verão',
      summerTitle: 'Festas Temáticas Diárias',
      summerDesc: 'Todos os dias, o pôr do sol é acompanhado por DJs, cocktails exclusivos e uma energia contagiante.',
      summerItems: ['Sunset Sessions', 'Noites Tropicais', 'Música ao Vivo'],
      winter: 'Inverno',
      winterTitle: 'Fins de Semana Especiais',
      winterDesc: 'O inverno no Paredão ganha vida com eventos selecionados e um ambiente aquecido e acolhedor.',
      winterItems: ['Brunch de Domingo', 'Noites de Vinho & Jazz', 'Eventos Privados'],
      ctaTitle: 'Organize o seu Evento Connosco',
      ctaDesc: 'Casamentos, Aniversários, Batizados ou Eventos de Empresa. Temos o espaço ideal para o seu momento especial.',
      ctaBtn: 'Pedir Orçamento'
    },
    menu: {
      badge: 'Sabores do Mar',
      title: 'Uma experiência gastronómica completa.',
      quote: '"Ingredientes frescos, receitas locais e um toque de modernidade em cada prato."',
      cat1: 'Pequeno-Almoço',
      cat2: 'Almoço & Jantar',
      cat3: 'Bebidas & Cocktails',
      time1: '10h - 12h',
      time2: '12h - 21h',
      timeAll: 'Todo o dia',
      viewOptions: 'Ver Opções',
      happyHour: 'Happy Hour Costa In',
      happyHourDesc: 'Cocktails de autor e petiscos com 20% de desconto das 17h às 19h.'
    },
    footer: {
      desc: 'O seu ponto de encontro no Paredão da Costa de Caparica. Design, música e gastronomia em perfeita harmonia.',
      hours: 'Horário',
      week: 'Segunda - Domingo',
      breakfast: 'Pequeno-Almoço',
      kitchen: 'Cozinha Aberta',
      breakfastTime: 'Desde as 10:00',
      kitchenTime: 'Até às 21:00',
      where: 'Onde Estamos',
      address: 'Avenida General Humberto Delgado, Muralha da praia, Apoio 19, Costa de Caparica',
      maps: 'Abrir no Google Maps',
      newsletter: 'Newsletter',
      newsDesc: 'Receba convites para as nossas festas exclusivas.',
      emailPlaceholder: 'Seu email',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Uso',
      complaints: 'Livro de Reclamações'
    }
  },
  en: {
    nav: {
      space: 'The Space',
      events: 'Events',
      menu: 'Menu',
      location: 'Location',
      book: 'Book Now',
      bookNow: 'Reserve Now'
    },
    hero: {
      badge: 'Feet in the sand, soul in the sea',
      title: 'Where the Sun sets',
      titleItalic: 'with style.',
      desc: 'Bar and Restaurant on the Costa de Caparica Promenade. Private terrace, cozy atmosphere and the best parties in the region.',
      viewMenu: 'View Menu',
      events: 'Events'
    },
    features: {
      welcome: 'Welcome to Costa In',
      title: 'A design retreat',
      titleLine2: 'by the sea.',
      desc: 'Costa In combines the rusticity of light wood with the elegance of copper and the freshness of natural plants. A modern environment, lit by soft neons, perfect for relaxing on the Caparica Promenade.',
      f1: 'Private Terrace',
      f1Desc: 'Located directly on the Promenade, with a privileged view of the Atlantic.',
      f2: 'Full Accessibility',
      f2Desc: 'Adapted space with ramps and WC for people with reduced mobility.',
      f3: 'Extended Hours',
      f3Desc: 'Open daily from 10am to 10pm. From breakfast to dinner.',
      f4: 'Tailor-made Events',
      f4Desc: 'We organize unforgettable birthdays, weddings and corporate events.',
      vibe: 'Copper, Wood & Plants'
    },
    events: {
      title: 'Our Agenda',
      desc: 'At Costa In, the fun has no season. From the summer buzz to the winter coziness.',
      summer: 'Summer',
      summerTitle: 'Daily Themed Parties',
      summerDesc: 'Every day, the sunset is accompanied by DJs, exclusive cocktails and a contagious energy.',
      summerItems: ['Sunset Sessions', 'Tropical Nights', 'Live Music'],
      winter: 'Winter',
      winterTitle: 'Special Weekends',
      winterDesc: 'Winter on the Promenade comes to life with selected events and a warm, welcoming atmosphere.',
      winterItems: ['Sunday Brunch', 'Wine & Jazz Nights', 'Private Events'],
      ctaTitle: 'Organize Your Event With Us',
      ctaDesc: 'Weddings, Birthdays, Baptisms or Corporate Events. We have the ideal space for your special moment.',
      ctaBtn: 'Request Quote'
    },
    menu: {
      badge: 'Sea Flavors',
      title: 'A complete gastronomic experience.',
      quote: '"Fresh ingredients, local recipes and a touch of modernity in every dish."',
      cat1: 'Breakfast',
      cat2: 'Lunch & Dinner',
      cat3: 'Drinks & Cocktails',
      time1: '10am - 12pm',
      time2: '12pm - 9pm',
      timeAll: 'All day',
      viewOptions: 'View Options',
      happyHour: 'Costa In Happy Hour',
      happyHourDesc: 'Signature cocktails and snacks with 20% discount from 5pm to 7pm.'
    },
    footer: {
      desc: 'Your meeting point on the Costa de Caparica Promenade. Design, music and gastronomy in perfect harmony.',
      hours: 'Opening Hours',
      week: 'Monday - Sunday',
      breakfast: 'Breakfast',
      kitchen: 'Kitchen Open',
      breakfastTime: 'From 10:00',
      kitchenTime: 'Until 21:00',
      where: 'Where We Are',
      address: 'Avenida General Humberto Delgado, Muralha da praia, Apoio 19, Costa de Caparica',
      maps: 'Open in Google Maps',
      newsletter: 'Newsletter',
      newsDesc: 'Receive invitations to our exclusive parties.',
      emailPlaceholder: 'Your email',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      complaints: 'Complaints Book'
    }
  }
};

const Navbar = ({ lang, setLang }: { lang: Language, setLang: (l: Language) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.space, href: '#espaco' },
    { name: t.events, href: '#eventos' },
    { name: t.menu, href: '#menu' },
    { name: t.location, href: '#contato' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center">
          <span className="font-sans font-bold tracking-tighter text-xl md:text-2xl text-white"
            style={{
              textShadow: '0 0 10px #3b82f6, 0 0 20px #2563eb',
              filter: scrolled ? 'drop-shadow(0 0 6px #3b82f6)' : 'drop-shadow(0 0 10px #3b82f6)',
              color: scrolled ? '#1e40af' : '#ffffff',
            }}
          >
            Costa <span style={{ color: '#3b82f6', textShadow: '0 0 12px #60a5fa, 0 0 24px #3b82f6' }}>In</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium uppercase tracking-widest hover:text-copper transition-colors ${scrolled ? 'text-slate-700' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex items-center gap-2 ml-4">
            <button 
              onClick={() => setLang('pt')} 
              className={`text-xs font-bold px-2 py-1 rounded ${lang === 'pt' ? 'bg-copper text-white' : scrolled ? 'text-slate-500' : 'text-white/60'}`}
            >
              PT
            </button>
            <button 
              onClick={() => setLang('en')} 
              className={`text-xs font-bold px-2 py-1 rounded ${lang === 'en' ? 'bg-copper text-white' : scrolled ? 'text-slate-500' : 'text-white/60'}`}
            >
              EN
            </button>
          </div>

          <button className="bg-copper hover:bg-copper/90 text-white px-6 py-2 rounded-full text-sm font-bold transition-all shadow-lg">
            {t.book}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className={`text-xs font-bold ${scrolled ? 'text-slate-900' : 'text-white'}`}
          >
            {lang.toUpperCase()}
          </button>
          <button className={scrolled ? 'text-slate-900' : 'text-white'} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-slate-800 text-lg font-medium border-b border-slate-100 pb-2"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-copper text-white py-3 rounded-xl font-bold mt-2">
              {t.bookNow}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ lang }: { lang: Language }) => {
  const t = translations[lang].hero;
  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <CostaNeonBackground className="w-full h-full" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 text-center px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 bg-copper/20 backdrop-blur-sm border border-copper/30 text-copper rounded-full text-xs font-bold uppercase tracking-[0.3em] mb-4">
            {t.badge}
          </span>
          <h1 className="text-2xl md:text-4xl font-serif text-white mb-3 leading-tight">
            {t.title} <span className="italic text-wood-light">{t.titleItalic}</span>
          </h1>
          <p className="text-sm md:text-base text-white/80 mb-6 max-w-xl mx-auto font-light leading-relaxed">
            {t.desc}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white text-sea-blue px-10 py-4 rounded-full font-bold hover:bg-sea-light transition-all shadow-2xl flex items-center justify-center gap-2">
              {t.viewMenu} <Utensils size={18} />
            </button>
            <button className="w-full sm:w-auto bg-copper text-white px-10 py-4 rounded-full font-bold hover:bg-copper/90 transition-all shadow-2xl flex items-center justify-center gap-2">
              {t.events} <Calendar size={18} />
            </button>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

const Features = ({ lang }: { lang: Language }) => {
  const t = translations[lang].features;
  const features = [
    {
      icon: <Waves className="w-8 h-8 text-sea-blue" />,
      title: t.f1,
      desc: t.f1Desc
    },
    {
      icon: <Accessibility className="w-8 h-8 text-sea-blue" />,
      title: t.f2,
      desc: t.f2Desc
    },
    {
      icon: <Clock className="w-8 h-8 text-sea-blue" />,
      title: t.f3,
      desc: t.f3Desc
    },
    {
      icon: <Users className="w-8 h-8 text-sea-blue" />,
      title: t.f4,
      desc: t.f4Desc
    }
  ];

  return (
    <section id="espaco" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={p8}
                alt="Interior do Costa In" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-wood-light/30 rounded-full -z-10 blur-2xl"></div>
            <div className="absolute top-1/2 -left-8 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-light-green/20 rounded-full flex items-center justify-center">
                  <Heart className="text-light-green fill-light-green" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Ambiente</p>
                  <p className="text-sm font-bold text-slate-800 italic">{t.vibe}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-copper font-bold uppercase tracking-widest text-sm">{t.welcome}</span>
            <h2 className="text-4xl md:text-5xl font-serif text-sea-blue mt-4 mb-8 leading-tight">
              {t.title} <br />{t.titleLine2}
            </h2>
            <p className="text-slate-600 mb-12 leading-relaxed">
              {t.desc}
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0">{f.icon}</div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">{f.title}</h3>
                    <p className="text-sm text-slate-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Events = ({ lang }: { lang: Language }) => {
  const t = translations[lang].events;
  return (
    <section id="eventos" className="py-24 bg-[#fdfaf5] text-slate-800 overflow-hidden relative">
      {/* Background Pattern - Sea elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <Compass className="w-full h-full scale-150 rotate-12 text-sea-blue" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-sea-blue font-bold uppercase tracking-widest text-sm">Agenda</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-6 text-sea-blue">{t.title}</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            {t.desc}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Summer Card - Natural Sandy Colors */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#fff9f0] border border-[#e8dcc4] p-10 rounded-[2rem] relative overflow-hidden group shadow-sm"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-[#b8860b]">
              <StarfishIcon className="w-32 h-32" />
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#fceabb] rounded-full flex items-center justify-center text-[#b8860b]">
                <ShellIcon className="w-6 h-6" />
              </div>
              <span className="inline-block px-4 py-1 bg-[#fceabb] text-[#b8860b] rounded-full text-xs font-bold uppercase">{t.summer}</span>
            </div>
            <h3 className="text-3xl font-serif mb-4 italic text-[#8b4513]">{t.summerTitle}</h3>
            <p className="text-slate-600 mb-8">
              {t.summerDesc}
            </p>
            <ul className="space-y-3 mb-8">
              {t.summerItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                  <ChevronRight size={16} className="text-[#b8860b]" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Winter Card - Deep Ocean Colors */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#f0f4f8] border border-[#d1dce5] p-10 rounded-[2rem] relative overflow-hidden group shadow-sm"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-sea-blue">
              <Anchor className="w-32 h-32" />
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#d1e3f0] rounded-full flex items-center justify-center text-sea-blue">
                <Compass className="w-6 h-6" />
              </div>
              <span className="inline-block px-4 py-1 bg-[#d1e3f0] text-sea-blue rounded-full text-xs font-bold uppercase">{t.winter}</span>
            </div>
            <h3 className="text-3xl font-serif mb-4 italic text-sea-blue">{t.winterTitle}</h3>
            <p className="text-slate-600 mb-8">
              {t.winterDesc}
            </p>
            <ul className="space-y-3 mb-8">
              {t.winterItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                  <ChevronRight size={16} className="text-sea-blue" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center bg-white border border-slate-100 p-8 rounded-3xl shadow-xl max-w-xl">
            <h4 className="text-2xl font-serif mb-2 text-sea-blue">{t.ctaTitle}</h4>
            <p className="text-slate-600 text-sm mb-6">{t.ctaDesc}</p>
            <button className="bg-copper text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all">
              {t.ctaBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = ({ lang }: { lang: Language }) => {
  const t = translations[lang].menu;
  const categories = [
    { icon: <Coffee />, name: t.cat1, time: t.time1 },
    { icon: <Utensils />, name: t.cat2, time: t.time2 },
    { icon: <GlassWater />, name: t.cat3, time: t.timeAll },
  ];

  return (
    <section id="menu" className="py-24 bg-sea-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-copper font-bold uppercase tracking-widest text-sm">{t.badge}</span>
            <h2 className="text-4xl md:text-5xl font-serif text-sea-blue mt-4">{t.title}</h2>
          </div>
          <p className="text-slate-500 max-w-sm italic">
            {t.quote}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
              <div className="w-14 h-14 bg-sea-light rounded-2xl flex items-center justify-center mb-6 text-sea-blue group-hover:bg-sea-blue group-hover:text-white transition-colors">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{cat.name}</h3>
              <p className="text-sm text-slate-400 mb-6 flex items-center gap-2">
                <Clock size={14} /> {cat.time}
              </p>
              <button className="text-copper font-bold text-sm flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                {t.viewOptions} <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-slate-900 rounded-[3rem] p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(57,255,20,0.1),transparent_50%)]"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl font-serif text-white mb-2">{t.happyHour}</h3>
              <p className="text-slate-400">{t.happyHourDesc}</p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 border border-neon-accent/30 rounded-full flex items-center justify-center">
                <GlassWater className="text-neon-accent" />
              </div>
              <div className="w-12 h-12 border border-neon-accent/30 rounded-full flex items-center justify-center">
                <Utensils className="text-neon-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: Language }) => {
  const t = translations[lang].footer;
  return (
    <footer id="contato" className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-copper rounded-full flex items-center justify-center">
                <Waves className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold text-sea-blue">
                Costa <span className="text-copper italic">In</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              {t.desc}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-sea-light rounded-full flex items-center justify-center text-sea-blue hover:bg-sea-blue hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-sea-light rounded-full flex items-center justify-center text-sea-blue hover:bg-sea-blue hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-xs tracking-widest">{t.hours}</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex justify-between">
                <span>{t.week}</span>
                <span className="font-bold text-slate-700">10:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>{t.breakfast}</span>
                <span>{t.breakfastTime}</span>
              </li>
              <li className="flex justify-between">
                <span>{t.kitchen}</span>
                <span>{t.kitchenTime}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-xs tracking-widest">{t.where}</h4>
            <div className="flex gap-3 text-sm text-slate-500 mb-4">
              <MapPin className="shrink-0 text-copper" size={18} />
              <p>{t.address}</p>
            </div>
            <button className="text-sea-blue font-bold text-sm underline underline-offset-4">
              {t.maps}
            </button>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-xs tracking-widest">{t.newsletter}</h4>
            <p className="text-sm text-slate-500 mb-4">{t.newsDesc}</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder={t.emailPlaceholder} 
                className="bg-sea-light border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-copper outline-none"
              />
              <button className="bg-sea-blue text-white p-2 rounded-lg">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-400">
          <p>© 2026 Costa In. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-sea-blue">{t.privacy}</a>
            <a href="#" className="hover:text-sea-blue">{t.terms}</a>
            <a href="#" className="hover:text-sea-blue">{t.complaints}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  const [lang, setLang] = useState<Language>('pt');
  const galleryImages = [c1, c3, c5, c6, c7, p5, p7, p8];

  return (
    <div className="font-sans selection:bg-copper selection:text-white">
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Features lang={lang} />
      <Events lang={lang} />
      <MenuSection lang={lang} />
      
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.04, y: -6 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`aspect-square rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'translate-y-4' : ''}`}
              >
                <img src={image} alt={`Vibe ${index + 1}`} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
};

export default App;

