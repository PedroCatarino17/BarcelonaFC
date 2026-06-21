import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const COLORS = {
  bg: "#08080E",
  bgAlt: "#0D0D18",
  grana: "#A50044",
  blue: "#004D98",
  gold: "#C8A94A",
  goldLight: "#E8CC7A",
  white: "#F5F5F0",
  gray: "#9A9A9A",
  dark: "#111120",
};

const IMAGES = {
  hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Camp_Nou_-_FC_Barcelona_vs_Bayer_Leverkusen%2C_2011-12_UEFA_Champions_League_%28Bild_1%29.jpg/1920px-Camp_Nou_-_FC_Barcelona_vs_Bayer_Leverkusen%2C_2011-12_UEFA_Champions_League_%28Bild_1%29.jpg",
  campNou: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Cam_Nou_aerial_%28cropped%29.jpg/1920px-Cam_Nou_aerial_%28cropped%29.jpg",
  messi: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg/800px-Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg",
  ronaldinho: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Ronaldinho_Gaucho.jpg/600px-Ronaldinho_Gaucho.jpg",
  xavi: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Xavi_Hernandez_2010.jpg/600px-Xavi_Hernandez_2010.jpg",
  iniesta: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Andres_Iniesta_World_Cup_2010.jpg/600px-Andres_Iniesta_World_Cup_2010.jpg",
  puyol: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Carles_Puyol_2011_cropped.jpg/600px-Carles_Puyol_2011_cropped.jpg",
  ucl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/UEFA_Champions_League_logo_2.svg/800px-UEFA_Champions_League_logo_2.svg.png",
  crowd: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/FC_Barcelona_vs._Manchester_City%2C_04.11.2014_%28B%29.jpg/1920px-FC_Barcelona_vs._Manchester_City%2C_04.11.2014_%28B%29.jpg",
  trophy: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/UEFA_Champions_League_%28Pokal%29_in_der_Commerzbank-Arena.jpg/800px-UEFA_Champions_League_%28Pokal%29_in_der_Commerzbank-Arena.jpg",
  laliga: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/FC_Barcelona_vs_Real_Madrid_CF%2C_2014_%28cropped%29.jpg/1920px-FC_Barcelona_vs_Real_Madrid_CF%2C_2014_%28cropped%29.jpg",
  history1: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Barca_1992_Wembley.jpg/1200px-Barca_1992_Wembley.jpg",
  history2: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/FC_Barcelona_-_Club_World_Cup_2011_-_FIFA_Club_World_Cup_2011_%288180028%29.jpg/1200px-FC_Barcelona_-_Club_World_Cup_2011_-_FIFA_Club_World_Cup_2011_%288180028%29.jpg",
  pedri: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Pedri_2022_%28cropped%29.jpg/800px-Pedri_2022_%28cropped%29.jpg",
  yamal: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Lamine_Yamal_2024_Euro.jpg/800px-Lamine_Yamal_2024_Euro.jpg",
  gavi: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Gavi_%282022%29_%28cropped%29.jpg/800px-Gavi_%282022%29_%28cropped%29.jpg",
};

const TROPHIES = [
  { icon: "⭐", title: "UEFA Champions League", count: 5, year: "1992 · 2006 · 2009 · 2011 · 2015" },
  { icon: "🏆", title: "La Liga", count: 27, year: "Mais recente: 2022-23" },
  { icon: "🥇", title: "Copa del Rey", count: 31, year: "Mais recente: 2020-21" },
  { icon: "🌍", title: "FIFA Club World Cup", count: 3, year: "2009 · 2011 · 2015" },
];

const LEGENDS = [
  { name: "Lionel Messi", img: IMAGES.messi, role: "Camisa 10 · 2004–2021", bio: "O maior de todos os tempos. 672 gols oficiais, 8 Bolas de Ouro. O Barcelona criou um gênio, e o gênio criou história." },
  { name: "Ronaldinho", img: IMAGES.ronaldinho, role: "Camisa 10 · 2003–2008", bio: "Trouxe alegria ao futebol como nenhum outro. Mágico, criativo, irresistível. Fez o Camp Nou aplaudir de pé um jogador rival." },
  { name: "Xavi Hernández", img: IMAGES.xavi, role: "Camisa 6 · 1998–2015", bio: "O cérebro do tiki-taka. Controlou o ritmo de uma era inteira. Hoje como técnico, continua escrevendo a história azul e grená." },
  { name: "Andrés Iniesta", img: IMAGES.iniesta, role: "Camisa 8 · 2002–2018", bio: "Elegância em forma de homem. O gol que deu ao mundo espanhol seu maior troféu. Invisível até o momento decisivo." },
  { name: "Carles Puyol", img: IMAGES.puyol, role: "Camisa 5 · 1999–2014", bio: "Coração e alma da defesa durante quinze anos. Liderança genuína, comprometimento total. Um capitão eterno." },
];

const PLAYERS = [
  { name: "Pedri", number: "8", pos: "Meio-Campo", img: IMAGES.pedri, stats: { gols: 24, assist: 31, jogos: 162 } },
  { name: "Lamine Yamal", number: "19", pos: "Extremo Direito", img: IMAGES.yamal, stats: { gols: 22, assist: 28, jogos: 89 } },
  { name: "Gavi", number: "6", pos: "Meio-Campo", img: IMAGES.gavi, stats: { gols: 15, assist: 20, jogos: 147 } },
];

const NEWS = [
  { title: "La Liga 2024-25: Barcelona domina a tabela com futebol total", category: "La Liga", date: "JUN 2025", img: IMAGES.laliga },
  { title: "Camp Nou: a maior reforma da história do futebol europeu", category: "Estádio", date: "MAI 2025", img: IMAGES.campNou },
  { title: "Lamine Yamal: o prodígio que está redefinindo o futuro do clube", category: "Jogadores", date: "ABR 2025", img: IMAGES.yamal },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useIntersect(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.12, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function useCounter(target, duration = 2200, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return val;
}

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: ${COLORS.bg};
    --bg-alt: ${COLORS.bgAlt};
    --grana: ${COLORS.grana};
    --blue: ${COLORS.blue};
    --gold: ${COLORS.gold};
    --gold-l: ${COLORS.goldLight};
    --white: ${COLORS.white};
    --gray: ${COLORS.gray};
    --dark: ${COLORS.dark};
  }

  html { scroll-behavior: smooth; font-size: 16px; }

  body {
    background: var(--bg);
    color: var(--white);
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
    cursor: none;
  }

  /* Custom cursor */
  .cursor {
    width: 10px; height: 10px;
    background: var(--gold);
    border-radius: 50%;
    position: fixed; top: 0; left: 0;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease, width 0.3s ease, height 0.3s ease, background 0.3s ease;
    mix-blend-mode: difference;
  }
  .cursor-ring {
    width: 36px; height: 36px;
    border: 1px solid rgba(200,169,74,0.5);
    border-radius: 50%;
    position: fixed; top: 0; left: 0;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: transform 0.18s ease, width 0.3s ease, height 0.3s ease;
  }
  .cursor.hover { width: 18px; height: 18px; }
  .cursor-ring.hover { width: 58px; height: 58px; border-color: rgba(200,169,74,0.9); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.5rem 4rem;
    transition: background 0.5s ease, padding 0.5s ease;
  }
  .navbar.scrolled {
    background: rgba(8,8,14,0.95);
    padding: 1rem 4rem;
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(200,169,74,0.1);
  }
  .nav-logo {
    display: flex; align-items: center; gap: 0.8rem;
    text-decoration: none;
  }
  .nav-logo-text {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.4rem;
    letter-spacing: 0.15em;
    color: var(--white);
  }
  .nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .nav-links a {
    color: rgba(245,245,240,0.65);
    text-decoration: none;
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    transition: color 0.3s ease;
    position: relative;
    padding-bottom: 4px;
  }
  .nav-links a::after {
    content: '';
    position: absolute; bottom: 0; left: 0;
    width: 0; height: 1px;
    background: var(--gold);
    transition: width 0.35s ease;
  }
  .nav-links a:hover { color: var(--white); }
  .nav-links a:hover::after { width: 100%; }
  .nav-cta {
    background: transparent;
    border: 1px solid var(--gold);
    color: var(--gold);
    font-family: 'Inter', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    padding: 0.6rem 1.6rem;
    cursor: none;
    transition: background 0.3s ease, color 0.3s ease;
  }
  .nav-cta:hover { background: var(--gold); color: var(--bg); }

  /* ── HERO ── */
  .hero {
    height: 100vh; width: 100%;
    position: relative;
    overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-size: cover;
    background-position: center;
    transform-origin: center;
    animation: kenBurns 18s ease-in-out infinite alternate;
    filter: brightness(0.38) saturate(1.1);
  }
  @keyframes kenBurns {
    0% { transform: scale(1) translateX(0); }
    100% { transform: scale(1.08) translateX(-2%); }
  }
  .hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(
      135deg,
      rgba(0,77,152,0.25) 0%,
      transparent 40%,
      transparent 60%,
      rgba(165,0,68,0.2) 100%
    );
  }
  .hero-overlay2 {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(8,8,14,0.9) 0%, transparent 50%, rgba(8,8,14,0.4) 100%);
  }
  .hero-particles {
    position: absolute; inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .particle {
    position: absolute;
    background: var(--gold);
    border-radius: 50%;
    animation: particleFloat linear infinite;
    opacity: 0;
  }
  @keyframes particleFloat {
    0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
    10% { opacity: 0.6; }
    90% { opacity: 0.3; }
    100% { transform: translateY(-100px) rotate(720deg); opacity: 0; }
  }
  .hero-light {
    position: absolute; top: -30%; left: 20%;
    width: 60%; height: 80%;
    background: radial-gradient(ellipse at center, rgba(200,169,74,0.06) 0%, transparent 70%);
    animation: lightPulse 4s ease-in-out infinite;
  }
  @keyframes lightPulse {
    0%, 100% { opacity: 0.5; transform: translateY(0); }
    50% { opacity: 1; transform: translateY(-20px); }
  }
  .hero-content {
    position: relative; z-index: 2;
    text-align: center;
    display: flex; flex-direction: column; align-items: center;
    gap: 1.5rem;
  }
  .hero-shield {
    width: 90px; height: 90px;
    animation: shieldEntry 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards, shieldFloat 6s ease-in-out 1.4s infinite;
    opacity: 0;
    filter: drop-shadow(0 0 30px rgba(200,169,74,0.4));
  }
  @keyframes shieldEntry {
    from { opacity: 0; transform: scale(0.6) translateY(-30px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes shieldFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  .hero-tagline {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-weight: 300;
    font-size: clamp(0.8rem, 1.5vw, 1rem);
    letter-spacing: 0.5em;
    color: var(--gold);
    text-transform: uppercase;
    opacity: 0;
    animation: fadeInUp 1s ease 0.6s forwards;
  }
  .hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(4.5rem, 12vw, 11rem);
    line-height: 0.88;
    letter-spacing: 0.04em;
    color: var(--white);
    opacity: 0;
    animation: fadeInUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
  }
  .hero-title span { color: var(--gold); }
  .hero-subtitle {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(1rem, 2.5vw, 1.8rem);
    letter-spacing: 0.6em;
    color: rgba(245,245,240,0.5);
    opacity: 0;
    animation: fadeInUp 1s ease 0.9s forwards;
  }
  .hero-divider {
    width: 1px; height: 50px;
    background: linear-gradient(to bottom, var(--gold), transparent);
    margin: 0.5rem auto;
    opacity: 0;
    animation: fadeIn 1s ease 1.3s forwards;
  }
  .hero-btn {
    display: inline-flex; align-items: center; gap: 0.8rem;
    background: transparent;
    border: 1px solid rgba(200,169,74,0.5);
    color: var(--white);
    font-family: 'Inter', sans-serif;
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    padding: 1rem 2.4rem;
    cursor: none;
    opacity: 0;
    animation: fadeInUp 1s ease 1.5s forwards;
    position: relative;
    overflow: hidden;
    transition: color 0.4s ease;
  }
  .hero-btn::before {
    content: '';
    position: absolute; inset: 0;
    background: var(--gold);
    transform: translateX(-101%);
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .hero-btn:hover::before { transform: translateX(0); }
  .hero-btn:hover { color: var(--bg); }
  .hero-btn span, .hero-btn svg { position: relative; z-index: 1; }
  .hero-scroll {
    position: absolute; bottom: 2.5rem; left: 50%;
    transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
    opacity: 0;
    animation: fadeIn 1s ease 2s forwards;
  }
  .hero-scroll span {
    font-size: 0.55rem;
    letter-spacing: 0.3em;
    color: rgba(245,245,240,0.4);
    text-transform: uppercase;
  }
  .scroll-line {
    width: 1px; height: 60px;
    background: linear-gradient(to bottom, var(--gold), transparent);
    animation: scrollAnim 2s ease-in-out infinite;
  }
  @keyframes scrollAnim {
    0% { opacity: 1; transform: scaleY(0); transform-origin: top; }
    50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
    51% { transform-origin: bottom; }
    100% { opacity: 0; transform: scaleY(0); transform-origin: bottom; }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  /* ── SECTION BASE ── */
  .section { padding: 7rem 0; position: relative; }
  .section-inner { max-width: 1400px; margin: 0 auto; padding: 0 4rem; }
  .section-eyebrow {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 0.8rem;
    letter-spacing: 0.4em;
    color: var(--gold);
    text-transform: uppercase;
    margin-bottom: 1rem;
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 7vw, 6.5rem);
    line-height: 0.9;
    letter-spacing: 0.03em;
    color: var(--white);
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s;
  }
  .section-title .accent { color: var(--gold); }
  .reveal .section-eyebrow,
  .reveal .section-title { opacity: 1; transform: translateY(0); }

  /* ── IDENTITY / INTRO ── */
  .identity {
    background: var(--bg-alt);
    overflow: hidden;
  }
  .identity-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6rem;
    align-items: center;
  }
  .identity-left { }
  .identity-desc {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.1rem, 1.8vw, 1.45rem);
    font-weight: 300;
    line-height: 1.75;
    color: rgba(245,245,240,0.75);
    margin-top: 2rem;
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s;
  }
  .reveal .identity-desc { opacity: 1; transform: translateY(0); }
  .identity-stats {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-top: 3rem;
  }
  .identity-stat { }
  .identity-stat-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 3.5rem;
    color: var(--gold);
    line-height: 1;
    opacity: 0; transform: translateY(15px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal .identity-stat-num { opacity: 1; transform: translateY(0); }
  .identity-stat-label {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gray);
    margin-top: 0.3rem;
  }
  .identity-right {
    position: relative;
    height: 580px;
    opacity: 0; transform: translateX(40px);
    transition: opacity 1s ease 0.4s, transform 1s ease 0.4s;
  }
  .reveal .identity-right { opacity: 1; transform: translateX(0); }
  .identity-img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: saturate(0.85) brightness(0.9);
  }
  .identity-img-border {
    position: absolute; inset: -12px;
    border: 1px solid rgba(200,169,74,0.2);
    pointer-events: none;
  }
  .identity-img-corner {
    position: absolute;
    width: 30px; height: 30px;
    border-color: var(--gold);
    border-style: solid;
  }
  .identity-img-corner.tl { top: -12px; left: -12px; border-width: 1px 0 0 1px; }
  .identity-img-corner.tr { top: -12px; right: -12px; border-width: 1px 1px 0 0; }
  .identity-img-corner.bl { bottom: -12px; left: -12px; border-width: 0 0 1px 1px; }
  .identity-img-corner.br { bottom: -12px; right: -12px; border-width: 0 1px 1px 0; }

  /* ── HISTORY TIMELINE ── */
  .history { background: var(--bg); }
  .timeline {
    position: relative;
    margin-top: 5rem;
  }
  .timeline::before {
    content: '';
    position: absolute;
    left: 50%; top: 0; bottom: 0;
    width: 1px;
    background: linear-gradient(to bottom, transparent, var(--gold) 10%, var(--gold) 90%, transparent);
    transform: translateX(-50%);
  }
  .timeline-item {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 3rem;
    align-items: center;
    margin-bottom: 5rem;
    opacity: 0;
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .timeline-item.left { transform: translateX(-40px); }
  .timeline-item.right { transform: translateX(40px); }
  .reveal .timeline-item { opacity: 1; transform: translateX(0); }
  .timeline-year {
    width: 80px; height: 80px;
    border: 1px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.1rem;
    letter-spacing: 0.1em;
    color: var(--gold);
    border-radius: 50%;
    background: var(--bg);
    z-index: 1;
    flex-shrink: 0;
  }
  .timeline-content {
    background: rgba(13,13,24,0.8);
    border: 1px solid rgba(200,169,74,0.12);
    padding: 2rem;
    position: relative;
  }
  .timeline-img {
    width: 100%; aspect-ratio: 16/9;
    object-fit: cover;
    display: block;
    margin-bottom: 1.2rem;
    filter: saturate(0.8);
    transition: filter 0.4s ease, transform 0.4s ease;
    overflow: hidden;
  }
  .timeline-content:hover .timeline-img { filter: saturate(1); }
  .timeline-tag {
    font-size: 0.6rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 0.5rem;
  }
  .timeline-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.3;
    color: var(--white);
    margin-bottom: 0.8rem;
  }
  .timeline-text {
    font-size: 0.85rem;
    line-height: 1.7;
    color: var(--gray);
  }
  .timeline-empty { }

  /* ── CAMP NOU ── */
  .campnou {
    height: 100vh;
    position: relative;
    overflow: hidden;
    display: flex; align-items: flex-end;
  }
  .campnou-bg {
    position: absolute; inset: 0;
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    filter: brightness(0.35) saturate(1.1);
  }
  .campnou-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(8,8,14,1) 0%, rgba(8,8,14,0.5) 40%, transparent 70%);
  }
  .campnou-content {
    position: relative; z-index: 2;
    padding: 0 4rem 5rem;
    max-width: 700px;
  }
  .campnou-label {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 0.8rem;
    letter-spacing: 0.4em;
    color: var(--gold);
    text-transform: uppercase;
    margin-bottom: 1.2rem;
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal .campnou-label { opacity: 1; transform: translateY(0); }
  .campnou-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3.5rem, 8vw, 7.5rem);
    line-height: 0.88;
    color: var(--white);
    margin-bottom: 1.5rem;
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.9s ease 0.1s, transform 0.9s ease 0.1s;
  }
  .campnou-title span { color: var(--gold); }
  .reveal .campnou-title { opacity: 1; transform: translateY(0); }
  .campnou-info {
    display: flex; gap: 3rem;
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s;
  }
  .reveal .campnou-info { opacity: 1; transform: translateY(0); }
  .campnou-stat-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.2rem;
    color: var(--gold);
  }
  .campnou-stat-label {
    font-size: 0.65rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gray);
    margin-top: 0.2rem;
  }

  /* ── TROPHIES ── */
  .trophies { background: var(--bg-alt); }
  .trophies-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    margin-top: 4rem;
    border: 1px solid rgba(200,169,74,0.12);
  }
  .trophy-item {
    padding: 3rem 2rem;
    background: var(--bg);
    text-align: center;
    position: relative;
    overflow: hidden;
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease, background 0.4s ease;
    border: 1px solid rgba(200,169,74,0.08);
  }
  .reveal .trophy-item { opacity: 1; transform: translateY(0); }
  .trophy-item:hover { background: rgba(13,13,24,0.9); }
  .trophy-item::before {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    transform: scaleX(0);
    transition: transform 0.5s ease;
  }
  .trophy-item:hover::before { transform: scaleX(1); }
  .trophy-icon { font-size: 2.5rem; margin-bottom: 1.2rem; }
  .trophy-count {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 5rem;
    line-height: 1;
    background: linear-gradient(135deg, var(--gold), var(--gold-l));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .trophy-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    font-weight: 600;
    color: var(--white);
    margin: 0.8rem 0 0.4rem;
  }
  .trophy-year {
    font-size: 0.6rem;
    letter-spacing: 0.15em;
    color: var(--gray);
    text-transform: uppercase;
  }

  /* ── LEGENDS ── */
  .legends { background: var(--bg); overflow: hidden; }
  .legends-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 0;
    margin-top: 4rem;
  }
  .legend-card {
    position: relative;
    overflow: hidden;
    aspect-ratio: 3/4;
    cursor: none;
  }
  .legend-img {
    width: 100%; height: 100%;
    object-fit: cover;
    object-position: top;
    filter: grayscale(0.4) brightness(0.7) saturate(0.9);
    transform: scale(1.02);
    transition: transform 0.7s ease, filter 0.7s ease;
  }
  .legend-card:hover .legend-img {
    transform: scale(1.08);
    filter: grayscale(0) brightness(0.75) saturate(1.1);
  }
  .legend-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(8,8,14,0.97) 0%, rgba(8,8,14,0.3) 50%, transparent 100%);
  }
  .legend-content {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 1.5rem;
  }
  .legend-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    letter-spacing: 0.04em;
    color: var(--white);
    line-height: 1;
  }
  .legend-role {
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    color: var(--gold);
    text-transform: uppercase;
    margin-top: 0.25rem;
    margin-bottom: 0;
    transition: margin-bottom 0.4s ease;
  }
  .legend-bio {
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.82rem;
    line-height: 1.65;
    color: rgba(245,245,240,0.72);
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.6s ease, margin-top 0.4s ease;
  }
  .legend-card:hover .legend-bio { max-height: 120px; margin-top: 0.75rem; }
  .legend-card:hover .legend-role { margin-bottom: 0.4rem; }
  .legend-line {
    width: 0; height: 1px;
    background: var(--gold);
    margin-top: 0.6rem;
    transition: width 0.5s ease 0.1s;
  }
  .legend-card:hover .legend-line { width: 30px; }

  /* ── PLAYERS ── */
  .players { background: var(--bg-alt); }
  .players-showcase {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    margin-top: 4rem;
  }
  .player-card {
    position: relative;
    overflow: hidden;
    aspect-ratio: 2/3;
    cursor: none;
  }
  .player-img {
    width: 100%; height: 100%;
    object-fit: cover;
    object-position: top;
    transform: scale(1.03);
    transition: transform 0.8s ease;
    filter: brightness(0.72) saturate(0.85);
  }
  .player-card:hover .player-img { transform: scale(1.09); filter: brightness(0.78) saturate(1); }
  .player-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(8,8,14,1) 0%, rgba(8,8,14,0.5) 35%, transparent 70%);
  }
  .player-number {
    position: absolute;
    top: 1.5rem; right: 1.5rem;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 5rem;
    color: rgba(200,169,74,0.12);
    line-height: 1;
    transition: color 0.4s ease, font-size 0.4s ease;
  }
  .player-card:hover .player-number { color: rgba(200,169,74,0.22); }
  .player-content {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 2rem;
  }
  .player-pos {
    font-size: 0.58rem;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 0.4rem;
  }
  .player-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.4rem;
    letter-spacing: 0.03em;
    line-height: 1;
    color: var(--white);
  }
  .player-stats {
    display: flex; gap: 1.5rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(200,169,74,0.2);
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.5s ease, margin-top 0.5s ease, padding-top 0.5s ease;
  }
  .player-card:hover .player-stats { max-height: 80px; }
  .player-stat-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.8rem;
    color: var(--gold);
    line-height: 1;
  }
  .player-stat-label {
    font-size: 0.55rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gray);
    margin-top: 0.15rem;
  }

  /* ── NEWS ── */
  .news { background: var(--bg); }
  .news-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-rows: auto auto;
    gap: 2px;
    margin-top: 4rem;
  }
  .news-card {
    position: relative;
    overflow: hidden;
    cursor: none;
  }
  .news-card:first-child {
    grid-row: 1 / 3;
    min-height: 600px;
  }
  .news-card:not(:first-child) { min-height: 295px; }
  .news-img {
    width: 100%; height: 100%;
    object-fit: cover;
    transform: scale(1.02);
    transition: transform 0.7s ease;
    filter: brightness(0.55) saturate(0.85);
  }
  .news-card:hover .news-img { transform: scale(1.06); filter: brightness(0.6) saturate(1); }
  .news-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(8,8,14,0.95) 0%, transparent 60%);
  }
  .news-content {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 2rem;
  }
  .news-cat {
    display: inline-block;
    font-size: 0.55rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--bg);
    background: var(--gold);
    padding: 0.25rem 0.7rem;
    margin-bottom: 0.7rem;
  }
  .news-date {
    font-size: 0.58rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gray);
    margin-bottom: 0.5rem;
    margin-left: 0.5rem;
  }
  .news-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.1rem, 2.2vw, 1.65rem);
    font-weight: 600;
    line-height: 1.3;
    color: var(--white);
    transition: color 0.3s ease;
  }
  .news-card:hover .news-title { color: var(--gold-l); }

  /* ── FOOTER ── */
  .footer {
    background: var(--dark);
    padding: 4rem;
    border-top: 1px solid rgba(200,169,74,0.12);
  }
  .footer-inner {
    max-width: 1400px; margin: 0 auto;
    display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 3rem;
  }
  .footer-brand { }
  .footer-brand-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.5rem;
    letter-spacing: 0.08em;
    color: var(--white);
    line-height: 1;
    margin-bottom: 0.3rem;
  }
  .footer-brand-tagline {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 0.85rem;
    color: var(--gold);
    letter-spacing: 0.2em;
    margin-bottom: 1.5rem;
  }
  .footer-desc {
    font-size: 0.8rem;
    line-height: 1.7;
    color: rgba(154,154,154,0.7);
    max-width: 300px;
  }
  .footer-col-title {
    font-size: 0.6rem;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1.2rem;
  }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; }
  .footer-links a {
    font-size: 0.8rem;
    color: rgba(154,154,154,0.7);
    text-decoration: none;
    transition: color 0.3s ease;
  }
  .footer-links a:hover { color: var(--white); }
  .footer-bottom {
    max-width: 1400px; margin: 2.5rem auto 0;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(200,169,74,0.1);
    display: flex; align-items: center; justify-content: space-between;
  }
  .footer-copy {
    font-size: 0.65rem;
    letter-spacing: 0.1em;
    color: rgba(154,154,154,0.45);
  }
  .footer-gold-line {
    width: 40px; height: 1px;
    background: var(--gold);
    opacity: 0.4;
  }

  /* ── GOLD LINE DIVIDER ── */
  .gold-divider {
    width: 60px; height: 1px;
    background: linear-gradient(90deg, var(--grana), var(--gold));
    margin-bottom: 1.5rem;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 1200px) {
    .trophies-grid { grid-template-columns: repeat(2, 1fr); }
    .legends-grid { grid-template-columns: repeat(3, 1fr); }
    .footer-inner { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 900px) {
    .navbar { padding: 1.2rem 2rem; }
    .section-inner { padding: 0 2rem; }
    .identity-inner { grid-template-columns: 1fr; }
    .identity-right { height: 380px; }
    .players-showcase { grid-template-columns: 1fr; }
    .legends-grid { grid-template-columns: repeat(2, 1fr); }
    .news-grid { grid-template-columns: 1fr; grid-template-rows: auto; }
    .news-card:first-child { grid-row: auto; min-height: 360px; }
    .campnou-content { padding: 0 2rem 3rem; }
    .nav-links { display: none; }
    .timeline::before { left: 0; }
    .timeline-item { grid-template-columns: auto 1fr; }
    .timeline-item.right { transform: none; }
    .timeline-empty { display: none; }
  }
  @media (max-width: 600px) {
    .trophies-grid { grid-template-columns: repeat(2, 1fr); }
    .legends-grid { grid-template-columns: 1fr 1fr; }
    .footer-inner { grid-template-columns: 1fr; }
    .campnou-info { flex-direction: column; gap: 1.2rem; }
  }
`;

// ─── SHIELD SVG ───────────────────────────────────────────────────────────────
function BarcelonaShield({ size = 90 }) {
  return (
    <svg className="hero-shield" width={size} height={size * 1.15} viewBox="0 0 100 115" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 2 L95 18 L95 58 Q95 92 50 112 Q5 92 5 58 L5 18 Z" fill="#004D98" stroke="#C8A94A" strokeWidth="1.5"/>
      {/* Blue/grana stripes */}
      <clipPath id="shield-clip">
        <path d="M50 2 L95 18 L95 58 Q95 92 50 112 Q5 92 5 58 L5 18 Z"/>
      </clipPath>
      <g clipPath="url(#shield-clip)">
        <rect x="5" y="2" width="15" height="110" fill="#A50044"/>
        <rect x="20" y="2" width="15" height="110" fill="#004D98"/>
        <rect x="35" y="2" width="15" height="110" fill="#A50044"/>
        <rect x="50" y="2" width="15" height="110" fill="#004D98"/>
        <rect x="65" y="2" width="15" height="110" fill="#A50044"/>
        <rect x="80" y="2" width="15" height="110" fill="#004D98"/>
        {/* Cross top */}
        <rect x="5" y="2" width="90" height="28" fill="#E0B020" opacity="0.18"/>
        <rect x="5" y="2" width="90" height="28" fill="none"/>
        {/* St George Cross */}
        <rect x="5" y="8" width="35" height="22" fill="none" stroke="none"/>
        <rect x="5" y="8" width="35" height="22" fill="#E8CC7A" opacity="0.08"/>
      </g>
      {/* Border */}
      <path d="M50 4 L93 19.5 L93 58 Q93 90 50 110 Q7 90 7 58 L7 19.5 Z" fill="none" stroke="#C8A94A" strokeWidth="1"/>
      {/* FCB letters placeholder */}
      <text x="50" y="72" textAnchor="middle" fontFamily="Bebas Neue, sans-serif" fontSize="10" fill="#E8CC7A" letterSpacing="2">FCB</text>
    </svg>
  );
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 12 + 8,
    delay: Math.random() * 8,
  }));

  return (
    <div className="hero-particles">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            bottom: "-10px",
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["História", "#historia"],
    ["Lendas", "#lendas"],
    ["Plantel", "#plantel"],
    ["Camp Nou", "#campnou"],
    ["Troféus", "#trofeus"],
    ["Notícias", "#noticias"],
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#" className="nav-logo">
        <svg width="26" height="30" viewBox="0 0 100 115" fill="none">
          <path d="M50 2 L95 18 L95 58 Q95 92 50 112 Q5 92 5 58 L5 18 Z" fill="#004D98" stroke="#C8A94A" strokeWidth="2"/>
          <clipPath id="n-clip"><path d="M50 2 L95 18 L95 58 Q95 92 50 112 Q5 92 5 58 L5 18 Z"/></clipPath>
          <g clipPath="url(#n-clip)">
            <rect x="5" y="2" width="18" height="110" fill="#A50044"/>
            <rect x="23" y="2" width="18" height="110" fill="#004D98"/>
            <rect x="41" y="2" width="18" height="110" fill="#A50044"/>
            <rect x="59" y="2" width="18" height="110" fill="#004D98"/>
            <rect x="77" y="2" width="18" height="110" fill="#A50044"/>
          </g>
        </svg>
        <span className="nav-logo-text">FC Barcelona</span>
      </a>
      <ul className="nav-links">
        {links.map(([label, href]) => (
          <li key={label}><a href={href}>{label}</a></li>
        ))}
      </ul>
      <button className="nav-cta">Sócio</button>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${IMAGES.hero})` }} />
      <div className="hero-overlay" />
      <div className="hero-overlay2" />
      <div className="hero-light" />
      <Particles />

      <div className="hero-content">
        <span className="hero-tagline">Fundado em 1899 · Barcelona, Espanha</span>
        <BarcelonaShield />
        <h1 className="hero-title">FC<br/><span>BARCELONA</span></h1>
        <p className="hero-subtitle">Més que un club</p>
        <div className="hero-divider" />
        <button className="hero-btn" onClick={() => document.getElementById("historia")?.scrollIntoView({ behavior: "smooth" })}>
          <span>Explorar</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

// ─── IDENTITY ─────────────────────────────────────────────────────────────────
function Identity() {
  const [ref, visible] = useIntersect();
  const stats = [
    { num: "1899", label: "Fundação" },
    { num: "125+", label: "Anos de glória" },
    { num: "30M+", label: "Sócios globais" },
    { num: "99", label: "Títulos oficiais" },
  ];

  return (
    <section className="section identity" id="identidade">
      <div className="section-inner">
        <div className={`identity-inner ${visible ? "reveal" : ""}`} ref={ref}>
          <div className="identity-left">
            <div className="gold-divider" />
            <p className="section-eyebrow">Nossa identidade</p>
            <h2 className="section-title">Mais que<br/><span className="accent">um clube</span></h2>
            <p className="identity-desc">
              O FC Barcelona não é apenas uma equipe de futebol. É uma ideia, uma filosofia, um modo de existir. Nascido em 1899, o clube sempre foi um símbolo de identidade cultural, resistência e beleza no esporte.
            </p>
            <div className="identity-stats">
              {stats.map((s, i) => (
                <div key={i} className="identity-stat">
                  <div className="identity-stat-num" style={{ transitionDelay: `${0.3 + i * 0.12}s` }}>{s.num}</div>
                  <div className="identity-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="identity-right">
            <img src={IMAGES.crowd} alt="Camp Nou cheia de torcedores" className="identity-img" />
            <div className="identity-img-border" />
            <div className="identity-img-corner tl" />
            <div className="identity-img-corner tr" />
            <div className="identity-img-corner bl" />
            <div className="identity-img-corner br" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HISTORY ──────────────────────────────────────────────────────────────────
const TIMELINE_DATA = [
  { year: "1899", tag: "Fundação", heading: "O nascimento de uma lenda", text: "Hans Gamper e onze fundadores criam um clube que vai além do esporte. Em Barcelona, nasce uma instituição cultural que une a cidade.", img: IMAGES.crowd, side: "right" },
  { year: "1992", tag: "Wembley", heading: "A primeira conquista europeia", text: "Ronald Koeman marca o gol que dá ao Barcelona seu primeiro título europeu. O sonho de Johan Cruyff se torna realidade diante de milhares de catalães.", img: IMAGES.history1, side: "left" },
  { year: "2009", tag: "Sexteto Histórico", heading: "O time mais dominante da história", text: "Com Guardiola no comando, o Barcelona conquista seis títulos em um único ano. Um feito sem precedentes no futebol mundial.", img: IMAGES.history2, side: "right" },
  { year: "2015", tag: "Último Treble", heading: "A última grande conquista europeia", text: "Messi, Neymar e Suárez devastam a Europa. O trio mais letal da história vence Champions, La Liga e Copa do Rei.", img: IMAGES.laliga, side: "left" },
];

function History() {
  const [ref, visible] = useIntersect();

  return (
    <section className="section history" id="historia">
      <div className="section-inner">
        <div className={visible ? "reveal" : ""} ref={ref}>
          <div className="gold-divider" />
          <p className="section-eyebrow">Linha do tempo</p>
          <h2 className="section-title">125 anos de<br/><span className="accent">história</span></h2>
        </div>
        <div className="timeline">
          {TIMELINE_DATA.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const [ref, visible] = useIntersect();
  const isLeft = item.side === "left";

  return (
    <div
      ref={ref}
      className={`timeline-item ${item.side} ${visible ? "reveal" : ""}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {isLeft ? (
        <>
          <div className="timeline-content">
            <img src={item.img} alt={item.heading} className="timeline-img" loading="lazy" />
            <p className="timeline-tag">{item.tag}</p>
            <h3 className="timeline-heading">{item.heading}</h3>
            <p className="timeline-text">{item.text}</p>
          </div>
          <div className="timeline-year">{item.year}</div>
          <div className="timeline-empty" />
        </>
      ) : (
        <>
          <div className="timeline-empty" />
          <div className="timeline-year">{item.year}</div>
          <div className="timeline-content">
            <img src={item.img} alt={item.heading} className="timeline-img" loading="lazy" />
            <p className="timeline-tag">{item.tag}</p>
            <h3 className="timeline-heading">{item.heading}</h3>
            <p className="timeline-text">{item.text}</p>
          </div>
        </>
      )}
    </div>
  );
}

// ─── CAMP NOU ─────────────────────────────────────────────────────────────────
function CampNou() {
  const [ref, visible] = useIntersect();

  return (
    <section className="campnou" id="campnou">
      <div className="campnou-bg" style={{ backgroundImage: `url(${IMAGES.campNou})` }} />
      <div className="campnou-overlay" />
      <div className={`campnou-content ${visible ? "reveal" : ""}`} ref={ref}>
        <p className="campnou-label">O templo do futebol</p>
        <h2 className="campnou-title">Camp<br/><span>Nou</span></h2>
        <div className="campnou-info">
          <div>
            <div className="campnou-stat-num">99.354</div>
            <div className="campnou-stat-label">Capacidade oficial</div>
          </div>
          <div>
            <div className="campnou-stat-num">1957</div>
            <div className="campnou-stat-label">Ano de inauguração</div>
          </div>
          <div>
            <div className="campnou-stat-num">#1</div>
            <div className="campnou-stat-label">Maior da Europa</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TROPHIES ─────────────────────────────────────────────────────────────────
function TrophyCounter({ target, start }) {
  const val = useCounter(target, 2000, start);
  return <span>{val}</span>;
}

function Trophies() {
  const [ref, visible] = useIntersect();

  return (
    <section className="section trophies" id="trofeus">
      <div className="section-inner">
        <div className={visible ? "reveal" : ""} ref={ref}>
          <div className="gold-divider" />
          <p className="section-eyebrow">Palmarés</p>
          <h2 className="section-title">Uma coleção<br/><span className="accent">de glórias</span></h2>
        </div>
        <div className={`trophies-grid ${visible ? "reveal" : ""}`}>
          {TROPHIES.map((t, i) => (
            <div
              key={i}
              className="trophy-item"
              style={{ transitionDelay: `${0.2 + i * 0.12}s` }}
            >
              <div className="trophy-icon">{t.icon}</div>
              <div className="trophy-count">
                <TrophyCounter target={t.count} start={visible} />
              </div>
              <div className="trophy-title">{t.title}</div>
              <div className="trophy-year">{t.year}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── LEGENDS ──────────────────────────────────────────────────────────────────
function Legends() {
  const [ref, visible] = useIntersect();

  return (
    <section className="section legends" id="lendas">
      <div className="section-inner">
        <div className={visible ? "reveal" : ""} ref={ref}>
          <div className="gold-divider" />
          <p className="section-eyebrow">Imortais</p>
          <h2 className="section-title">As<br/><span className="accent">lendas</span></h2>
        </div>
      </div>
      <LegendsGrid />
    </section>
  );
}

function LegendsGrid() {
  const [ref, visible] = useIntersect();

  return (
    <div className={`legends-grid ${visible ? "reveal" : ""}`} ref={ref}>
      {LEGENDS.map((l, i) => (
        <div key={i} className="legend-card">
          <img src={l.img} alt={l.name} className="legend-img" loading="lazy" />
          <div className="legend-overlay" />
          <div className="legend-content">
            <div className="legend-name">{l.name}</div>
            <div className="legend-role">{l.role}</div>
            <div className="legend-bio">{l.bio}</div>
            <div className="legend-line" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── PLAYERS ──────────────────────────────────────────────────────────────────
function Players() {
  const [ref, visible] = useIntersect();

  return (
    <section className="section players" id="plantel">
      <div className="section-inner">
        <div className={visible ? "reveal" : ""} ref={ref}>
          <div className="gold-divider" />
          <p className="section-eyebrow">Geração atual</p>
          <h2 className="section-title">O futuro é<br/><span className="accent">azul-grená</span></h2>
        </div>
      </div>
      <PlayersGrid />
    </section>
  );
}

function PlayersGrid() {
  const [ref, visible] = useIntersect();

  return (
    <div className={`players-showcase ${visible ? "reveal" : ""}`} ref={ref}>
      {PLAYERS.map((p, i) => (
        <div key={i} className="player-card">
          <img src={p.img} alt={p.name} className="player-img" loading="lazy" />
          <div className="player-overlay" />
          <div className="player-number">{p.number}</div>
          <div className="player-content">
            <div className="player-pos">{p.pos}</div>
            <div className="player-name">{p.name}</div>
            <div className="player-stats">
              <div>
                <div className="player-stat-num">{p.stats.gols}</div>
                <div className="player-stat-label">Gols</div>
              </div>
              <div>
                <div className="player-stat-num">{p.stats.assist}</div>
                <div className="player-stat-label">Assist.</div>
              </div>
              <div>
                <div className="player-stat-num">{p.stats.jogos}</div>
                <div className="player-stat-label">Jogos</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── NEWS ─────────────────────────────────────────────────────────────────────
function News() {
  const [ref, visible] = useIntersect();

  return (
    <section className="section news" id="noticias">
      <div className="section-inner">
        <div className={visible ? "reveal" : ""} ref={ref}>
          <div className="gold-divider" />
          <p className="section-eyebrow">Últimas notícias</p>
          <h2 className="section-title">No coração<br/><span className="accent">do jogo</span></h2>
        </div>
        <div className="news-grid">
          {NEWS.map((n, i) => (
            <div key={i} className="news-card">
              <img src={n.img} alt={n.title} className="news-img" loading="lazy" />
              <div className="news-overlay" />
              <div className="news-content">
                <div>
                  <span className="news-cat">{n.category}</span>
                  <span className="news-date">{n.date}</span>
                </div>
                <h3 className="news-title">{n.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-name">FC Barcelona</div>
          <div className="footer-brand-tagline">Més que un club</div>
          <p className="footer-desc">
            Desde 1899, o FC Barcelona representa muito mais do que futebol. É identidade, cultura, paixão e uma filosofia que une pessoas em todo o mundo.
          </p>
        </div>
        <div>
          <p className="footer-col-title">O clube</p>
          <ul className="footer-links">
            {["História", "Presidente", "Corpo Técnico", "Valores", "Fundação"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Equipes</p>
          <ul className="footer-links">
            {["Primeira Equipe", "Barça B", "Academia", "Futebol Feminino", "Basquete"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Experiências</p>
          <ul className="footer-links">
            {["Camp Nou Tour", "Museu", "Loja Oficial", "Ingressos", "Hospitalidade"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom" style={{ maxWidth: 1400, margin: "2.5rem auto 0", paddingTop: "1.5rem", borderTop: "1px solid rgba(200,169,74,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="footer-copy">© 2025 FC Barcelona. Experiência digital criada como portfólio criativo.</span>
        <div className="footer-gold-line" />
        <span className="footer-copy">Azul. Grená. Glória.</span>
      </div>
    </footer>
  );
}

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };

    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.14;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + "px";
        ringRef.current.style.top = ringPos.current.y + "px";
      }
      raf.current = requestAnimationFrame(animate);
    };

    const over = () => {
      cursorRef.current?.classList.add("hover");
      ringRef.current?.classList.add("hover");
    };
    const out = () => {
      cursorRef.current?.classList.remove("hover");
      ringRef.current?.classList.remove("hover");
    };

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, .legend-card, .player-card, .news-card, .trophy-item").forEach(el => {
      el.addEventListener("mouseenter", over);
      el.addEventListener("mouseleave", out);
    });
    raf.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: globalCSS }} />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Identity />
        <History />
        <CampNou />
        <Trophies />
        <Legends />
        <Players />
        <News />
      </main>
      <Footer />
    </>
  );
}
