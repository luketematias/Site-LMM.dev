import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Instagram,
  Menu,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Contato', href: '#contato' },
];

const services = [
  {
    title: 'Sites institucionais para empresas locais',
    description:
      'Perfeito para apresentar sua empresa, mostrar serviços, localização, horários e canais de contato de forma clara e profissional.',
  },
  {
    title: 'Landing pages: para divulgar serviços, produtos ou eventos',
    description:
      'Uma página direta, pensada para chamar atenção, explicar a oferta e levar o visitante para uma ação',
  },
  {
    title: 'Portfólios profissionais para autônomos e criadores',
    description:
      'Ideal para mostrar quem você é, seus trabalhos, habilidades e formas de contato, passando mais confiança para futuros clientes.',
  },
];

const strengths = [
  'Layout moderno, responsivo tanto para computador ou celular',
  'Execelente atendimento antes, durante e depois da entrega do site',
  'Preço acessível comparado ao mercado',
  'Ajuda e informação sobre qualquer dúvida relacionada'
];

const processSteps = [
  {
    title: 'Conversa inicial',
    text: 'Entendo o negócio, o público que você quer atingir e quais informações precisam aparecer no site.',
  },
  {
    title: 'Criação de um Wireframe',
    text: 'Crio um esboço inicial da página para definir a ordem das seções, a posição dos textos, botões, imagens e contatos antes de partir para o visual final.',
  },
  {
    title: 'Criação do site: Estrutura e visual',
    text: 'Crio o site, organizo as seções, textos, cores e estilo para criar uma versão bonita, clara e responsiva.',
  },
  {
    title: 'Ajustes finais',
    text: 'Refino detalhes com você, testo e deixo tudo pronto para divulgar com confiança.',
  },
];

const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path}`;

function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [isIntroVisible, setIsIntroVisible] = useState(true);

  const selectedStep = processSteps[activeProcessStep];

  function showPreviousStep() {
    setActiveProcessStep((current) => (current === 0 ? processSteps.length - 1 : current - 1));
  }

  function showNextStep() {
    setActiveProcessStep((current) => (current === processSteps.length - 1 ? 0 : current + 1));
  }

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  }, [isDark]);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setIsIntroVisible(false), 4100);

    return () => window.clearTimeout(introTimer);
  }, []);

  return (
    <main className="app-shell">
      {isIntroVisible && (
        <div className="intro-loader" role="status" aria-label="Carregando site LMM.dev">
          <div className="intro-shutter intro-shutter-top" aria-hidden="true" />
          <div className="intro-shutter intro-shutter-bottom" aria-hidden="true" />
          <div className="intro-core">
            <div className="intro-logo-wrap">
              <img className="intro-logo intro-logo-light" src={assetPath('logo-clara-grande.png')} alt="" />
              <img className="intro-logo intro-logo-dark" src={assetPath('logo-escura-grande.png')} alt="" />
            </div>
            <div className="intro-line" aria-hidden="true" />
            <p>Inicializando experiência</p>
          </div>
        </div>
      )}

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="LMM.dev inicio">
          <img className="brand-icon brand-icon-light" src={assetPath('lmm-header-logo-light.png')} alt="" aria-hidden="true" />
          <img className="brand-icon brand-icon-dark" src={assetPath('lmm-header-logo-dark.png')} alt="" aria-hidden="true" />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => setIsDark((current) => !current)}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Modo claro' : 'Modo escuro'}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a className="header-cta" href="#contato">
            Contato
          </a>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <nav className="mobile-nav" aria-label="Navegação mobile">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}

      <section className="hero-section" id="inicio">
        <div className="hero-content">
          <p className="eyebrow">
            <Sparkles size={16} />
            Sites modernos para negócios que querem aparecer
          </p>
          <h1 className="hero-logo-heading">
            <img className="hero-logo hero-logo-light" src={assetPath('logo-clara-grande.png')} alt="LMM.dev" />
            <img className="hero-logo hero-logo-dark" src={assetPath('logo-escura-grande.png')} alt="LMM.dev" />
          </h1>
          <p className="hero-text">
            Transformo ideias simples em presenças digitais profissionais para empresas locais,
            autônomos e projetos pessoais.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#contato">
              Entre em contato comigo!
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href="#servicos">
              Ver serviços
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Painel visual sobre desenvolvimento web">
          <div className="code-window">
            <div className="window-dots">
              <span />
              <span />
              <span />
            </div>
            <pre>{`const site = {
  visual: 'moderno',
  layout: 'responsivo',
  contato: 'WhatsApp',
  objetivo: 'vender melhor'
};`}</pre>
          </div>
          <div className="floating-card result-card">
            <Code2 size={22} />
            <div>
              <strong>React + TypeScript</strong>
              <span>Base atual e profissional</span>
            </div>
          </div>
          <div className="floating-card speed-card">
            <CheckCircle2 size={22} />
            <div>
              <strong>Simples, mas valioso</strong>
              <span>Visual cuidado e fácil contato</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="sobre">
        <div className="about-heading">
          <p className="section-kicker">Sobre mim:</p>
          <h2>Mas então, quem sou eu?</h2>
        </div>
        <div className="about-content">
          <figure className="about-photo-card">
            <img src={assetPath('lucas-retrato.jpg')} alt="Retrato de Lucas Matias" />
          </figure>
          <div className="section-copy">
            <p>
              Meu nome é Lucas Matias, tenho 18 anos, sou técnico em Desenvolvimento de Sistemas e hoje curso Matemática
              na UFMG. Sou bastante extrovertido e curioso pela vida, e com essa curiosidade eu finalmente entendi o tal
              "valor do dinheiro" que meu pai tanto falava. Cada centavo importa, e cada esforço também. Sou um garoto
              que tem ambição e determinação para correr atrás do meu objetivo de vida.
            </p>
            <p>
              Meu objetivo de vida é conquistar uma condição financeira tão boa, ao ponto de poder ajudar todas as
              pessoas que já me ajudaram e apoiaram, além de ajudar pessoas que realmente necessitam. Sei que, para
              alcançar esse objetivo, vou ter que ralar muito, por isso, essa ideia de desenvolver e vender sites é o
              começo da minha trajetória.
            </p>
            <p>
              Meu foco aqui é desenvolver sites objetivos, modernos e responsivos, sem complicar o que
              não precisa ser complicado. Mesmo quando o projeto é simples, ele merece ser bonito,
              organizado e confiável, porque muitas vezes é o primeiro contato do cliente com o seu
              trabalho.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="servicos">
        <div className="section-heading">
          <p className="section-kicker">O que eu faço:</p>
          <h2>Sites para apresentar, divulgar e gerar contato.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <a className="service-card" href="#contato" key={service.title}>
              <CheckCircle2 size={22} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section split-band full-bleed">
        <div>
          <p className="section-kicker">Diferenciais</p>
          <h2>Um site com cuidado de ponta a ponta.</h2>
        </div>
        <div className="strength-list">
          {strengths.map((strength) => (
            <div className="strength-item" key={strength}>
              <CheckCircle2 size={20} />
              <span>{strength}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="processo">
        <div className="process-heading">
          <div>
            <p className="section-kicker">Como funciona:</p>
            <h2>Um processo simples para tirar o site do papel.</h2>
          </div>
          <div className="process-controls" aria-label="Controles do carrossel">
            <button className="icon-button" type="button" onClick={showPreviousStep} aria-label="Etapa anterior">
              <ChevronLeft size={22} />
            </button>
            <button className="icon-button" type="button" onClick={showNextStep} aria-label="Próxima etapa">
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
        <div className="process-timeline" aria-label="Etapas do processo">
          {processSteps.map((step, index) => (
            <button
              className={index === activeProcessStep ? 'process-step active' : 'process-step'}
              type="button"
              key={step.title}
              onClick={() => setActiveProcessStep(index)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step.title}</strong>
            </button>
          ))}
        </div>
        <div className="process-carousel" aria-live="polite">
          <div className="process-feature">
            <span>{String(activeProcessStep + 1).padStart(2, '0')}</span>
            <div>
              <h3>{selectedStep.title}</h3>
              <p>{selectedStep.text}</p>
            </div>
          </div>
          <div className="process-dots" aria-label="Selecionar etapa">
            {processSteps.map((step, index) => (
              <button
                className={index === activeProcessStep ? 'process-dot active' : 'process-dot'}
                type="button"
                key={step.title}
                onClick={() => setActiveProcessStep(index)}
                aria-label={`Ir para etapa ${index + 1}: ${step.title}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div>
          <p className="section-kicker"></p>
          <h2>Vamos conversar sobre o seu site?</h2>
          <p>
            Me envie uma mensagem contando o que você quer divulgar. Eu te ajudo a organizar as
            ideias e transformar isso em uma página profissional, bonita e acessível.
          </p>
        </div>
        <div className="contact-actions">
          <a className="primary-button" href="https://wa.me/5531997073763" target="_blank" rel="noreferrer">
            <MessageCircle size={18} />
            Chamar no WhatsApp
          </a>
          <a className="secondary-button" href="https://www.instagram.com/lmm.dev/" target="_blank" rel="noreferrer">
            <Instagram size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;
