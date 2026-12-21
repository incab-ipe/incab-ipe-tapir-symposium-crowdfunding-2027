const PAYPAL_URLS = {
  en: "https://www.paypal.com/donate?token=P48nMqljaxQYEMYkVpB3hc6XufjGkRBKzFG8GAEXwhdlYBpcARbOCqFEN82hXiGwG2ox3fqp8w7-LKty&locale.x=en_BR",
  pt: "https://www.paypal.com/donate?token=P48nMqljaxQYEMYkVpB3hc6XufjGkRBKzFG8GAEXwhdlYBpcARbOCqFEN82hXiGwG2ox3fqp8w7-LKty&locale.x=pt_BR",
};
const INCAB_URL =
  "https://www.instagram.com/incab.brasil/?hl=en";
const SYMPOSIUM_URL = "https://tapirs.org/international-tapir-symposium/";
const INSTAGRAM_VIDEO_URL = "https://www.instagram.com/p/DhN21hHhwv3/";
const CAMPAIGN_TOTAL_BRL = 40000;
const CAMPAIGN_TOTAL_USD = 6500;
// Manually update both raised values in their respective currencies; no conversion is performed.
const AMOUNT_RAISED_BRL = 0;
const AMOUNT_RAISED_USD = 0;
const panelImages = [
  "./assets/symposium-poster.png",
  "./assets/anta_01.jpg",
  "./assets/proce_01.jpg",
];
const teamImages = [
  "./assets/foto-1.jpg",
  "./assets/foto-2.jpg",
  "./assets/foto-3.jpeg",
  "./assets/foto-4.jpeg",
  "./assets/foto-5.jpg",
  "./assets/foto-6.png",
];

const copy = {
  pt: {
    language: "EN",
    switchLabel: "Mudar para inglês",
    official: "SITE DO SIMPÓSIO",
    eyebrow: "CAMPANHA DE FINANCIAMENTO COLETIVO INCAB-IPÊ | 2026-2027",
    heroTitle: "Leve a equipe da INCAB-IPÊ ao 9° Simpósio Internacional sobre Antas!",
    heroPhotoCaption:
      "Parte da equipe da INCAB-IPÊ e voluntários em expedição de campo no Pantanal/MS. Julho de 2026.",
    symposiumPhotoCaption:
      "Participantes do Simpósio realizado em Campo Grande, Mato Grosso do Sul, Brasil, em 2024.",
    heroAerialAlt:
      "Vista aérea dos participantes formando a palavra tapir durante o simpósio de 2024",
    date: "24—28 MAIO 2027",
    place: "CALI, COLÔMBIA",
    donate: "FAÇA AQUI A SUA CONTRIBUIÇÃO",
    p1Tag: "01 / SOBRE O SIMPÓSIO",
    p1: [
      "Você já parou para pensar em quantos pesquisadores e conservacionistas, em diferentes partes do planeta, trabalham incansavelmente para que as quatro espécies de anta continuem existindo em seus ambientes naturais?",
      "Pois é: não somos milhares, mas somos centenas de profissionais que trabalham pela conservação das antas — <strong>e vamos nos reunir em maio de 2027, em Cali, na Colômbia, para o Simpósio Internacional sobre Antas (International Tapir Symposium)</strong>. Realizado a cada três anos pelo Grupo de Especialistas em Antas da Comissão de Sobrevivência de Espécies (SSC) da União Internacional para a Conservação da Natureza (IUCN), o evento teve sua edição mais recente em 2024, em Campo Grande (MS), no Brasil. Na ocasião, reuniu-se um grupo de 90 especialistas de 17 países, incluindo nossa equipe da INCAB-IPÊ!",
    ],
    p1Highlight:
      "E, claro, queremos MUITO participar do próximo simpósio, na Colômbia! Para tornar essa participação possível, gostaríamos muito de contar com seu apoio para cobrir os custos de viagem de cinco integrantes da nossa equipe. Nossa equipe é pequena, e cada membro tem sua área de especialidade. A possibilidade de participação de cinco profissionais nos permitiria aproveitar ao máximo a experiência em benefício do projeto e também compartilhar nosso trabalho e aprender sobre outras iniciativas de conservação ao redor do mundo.",
    p1Link: "Visite a página oficial do Simpósio",
    panelLabels: ["SOBRE O SIMPÓSIO", "SOBRE A INCAB-IPÊ", "COMO APOIAR", "A EQUIPE"],
    p2Tag: "02 / SOBRE A INCAB-IPÊ",
    p2: [
      "A INCAB (Iniciativa Nacional para a Conservação da Anta Brasileira) é um projeto do IPÊ (Instituto de Pesquisas Ecológicas) com três décadas de atuação em pesquisa e conservação da anta no Brasil. Esse trabalho resultou no maior conjunto de dados sobre antas do mundo, com grande potencial para apoiar outros projetos na América Latina e no Sudeste Asiático. Em edições anteriores do simpósio, a INCAB-IPÊ compartilhou resultados de estudos sobre a ecologia, o comportamento, a genética e a saúde da anta brasileira em cinco biomas do país.",
      "Além dos resultados científicos, compartilhamos experiências de conservação desenvolvidas em parceria com tomadores de decisão e com instituições públicas e privadas. Essas iniciativas buscam reduzir as ameaças às antas, como colisões veiculares em rodovias, contaminação por agroquímicos, metais e microplásticos, incêndios e caça, entre outras. Também apoiamos a criação de áreas protegidas, a avaliação do risco de extinção para listas vermelhas e a elaboração de planos de ação regionais, nacionais e internacionais.",
      "Hoje, a INCAB-IPÊ é uma referência internacional na conservação de antas. Ao longo de 30 anos, acumulamos experiência prática que pode contribuir para projetos dedicados à conservação das quatro espécies em diferentes partes do mundo.",
      "<strong>Sua contribuição nos ajudará a compartilhar conhecimento com a comunidade internacional, fortalecer parcerias e estabelecer novas colaborações. Com seu apoio, poderemos levar a equipe da INCAB-IPÊ à Colômbia em 2027.</strong>",
    ],
    p2Link: "SAIBA MAIS SOBRE A INCAB-IPÊ EM NOSSO PERFIL NO INSTAGRAM",
    p3Tag: "03 / O PEDIDO DE APOIO",
    p3: [
      "No vídeo desta página, cada integrante da equipe apresenta seus interesses, motivações e expectativas para o simpósio. O encontro com profissionais de diferentes países permitirá trocar experiências, buscar soluções para desafios comuns e ampliar nossas colaborações — além de contribuir para o desenvolvimento profissional e pessoal da equipe.",
      '<span class="highlight-lead">Por que precisamos da sua ajuda?</span><br />Os custos de levar cinco integrantes da equipe ao simpósio são elevados. Nossa estimativa totaliza <strong>R$40.000</strong>, ou <strong>R$8.000</strong> por pessoa. Esse valor cobre as inscrições no evento, as passagens aéreas de ida e volta para Cali, a hospedagem em Airbnb compartilhado e alimentação.',
      "Queremos que você também faça parte desse encontro! Nossos apoiadores receberão atualizações diárias sobre a participação da equipe, as sessões do evento e os encontros com pesquisadores. Também compartilharemos notícias nas redes sociais, onde temos cerca de 16 mil seguidores no Instagram e 15 mil no Facebook.",
      "Toda contribuição faz diferença!\n\nAgradecemos de coração a quem puder contribuir, divulgar a campanha ou torcer para que alcancemos nossa meta.\n\nMuito, muito, muito obrigada!\n\n<strong>Equipe INCAB-IPÊ</strong>",
    ],
    total: "TOTAL DA CAMPANHA",
    totalValue: "R$ 40.000,00",
    covered: "VALOR ARRECADADO",
    coveredValue: "R$ 0,00",
    needed: "VALOR QUE FALTA",
    neededValue: "R$ 40.000,00",
    p3Button: "FAÇA AQUI A SUA CONTRIBUIÇÃO",
    teamTag: "04 / A EQUIPE",
    teamVideoTag: "",
    teamVideoFallback: "Abrir vídeo no Instagram",
    teamVideoDirect: "Se o vídeo não aparecer, assista diretamente no Instagram ↗",
    teamNames: [
      "Patrícia Medici",
      "Gabriela Medeiros de Pinho",
      "Raquel de Oliveira Alves",
      "Caroline Testa José",
      "Yuri Souza",
      "Mariana Iuksz",
    ],
    teamRoles: [
      "Coordenadora",
      "Geneticista",
      "Jornalista",
      "Veterinária",
      "Analista de dados",
      "Bióloga de campo",
    ],
    teamMotivations: [
      "Coordenar a participação da equipe e fortalecer novas parcerias de conservação.",
      "Compartilhar resultados genéticos para ampliar o conhecimento sobre as antas.",
      "Levar a conservação das antas a mais pessoas por meio da comunicação.",
      "Contribuir com o cuidado, a saúde e o bem-estar das antas.",
      "Transformar dados em informações úteis para a conservação.",
      "Aprimorar o conhecimento de campo sobre as antas e seus habitats.",
    ],
    teamAlt: "Retrato provisório de uma integrante da equipe",
    footer:
      "INCAB-IPÊ · 9º SIMPÓSIO INTERNACIONAL SOBRE ANTAS · CALI, COLÔMBIA, 2027",
    back: "↑ VOLTAR AO TOPO",
    posterAlt: "Cartaz do 9º International Tapir Symposium em Cali, Colômbia",
    imageAlt: "Anta brasileira em seu ambiente natural",
  },
  en: {
    language: "PT",
    switchLabel: "Switch to Portuguese",
    official: "SYMPOSIUM WEBSITE",
    eyebrow: "LTCI-IPÊ CROWDFUNDING CAMPAIGN | 2026-2027",
    heroTitle: "Bring the LTCI-IPÊ team to the 9th International Tapir Symposium!",
    heroPhotoCaption:
      "Part of the LTCI-IPÊ team and volunteers during a field expedition in the Pantanal/MS. July 2026.",
    symposiumPhotoCaption:
      "Participants in the Symposium held in Campo Grande, Mato Grosso do Sul, Brazil, in 2024.",
    heroAerialAlt:
      "Aerial view of participants forming the word tapir during the 2024 symposium",
    date: "MAY 24—28 2027",
    place: "CALI, COLOMBIA",
    donate: "MAKE YOUR CONTRIBUTION HERE",
    p1Tag: "01 / THE SYMPOSIUM",
    p1: [
      "Can you imagine how many researchers and conservationists around the world work tirelessly to ensure that the four tapir species continue to exist in their natural habitats?",
      "There aren't many of us—but together, we form a network of several hundred professionals committed to conserving tapirs and their remaining habitats. <strong>In May 2027, we will gather in Cali, Colombia, for the International Tapir Symposium</strong>. Held every three years by the Tapir Specialist Group—one of the most active networks within the International Union for Conservation of Nature's (IUCN) Species Survival Commission (SSC)—the symposium brings tapir experts together from around the world. At the 2024 meeting in Campo Grande, Brazil, 90 specialists from 17 countries took part, including our team.",
    ],
    p1Highlight:
      "We are determined to take part in the next symposium in Colombia—and we need your help to get there. Your support will help cover travel costs for five members of our small team, each bringing a different area of expertise. With five of us there, we can share more of our work, learn from conservation initiatives around the world, and bring valuable insights back to our project.",
    p1Link: "Visit the official Symposium website",
    panelLabels: ["THE SYMPOSIUM", "ABOUT THE LTCI-IPÊ", "HOW TO HELP", "THE TEAM"],
    p2Tag: "02 / ABOUT THE LTCI-IPÊ",
    p2: [
      "The Lowland Tapir Conservation Initiative (LTCI) is a project of IPÊ (Institute for Ecological Research), which has spent three decades advancing lowland tapir research and conservation in Brazil. Our work has generated the world's largest tapir dataset, with the potential to support conservation projects across Latin America and Southeast Asia. At previous symposia, we have shared findings on the ecology, behavior, genetics, and health of lowland tapirs across five Brazilian biomes.",
      "We also shared practical conservation approaches developed with decision-makers and public and private institutions. We work to reduce threats such as road collisions, contamination from agrochemicals, metals, and microplastics, wildfires, and hunting, among others. Our work also supports the creation of protected areas, Red List extinction-risk assessments, and conservation action plans at regional, national, and international levels. As an internationally recognized leader in tapir conservation, the LTCI-IPÊ brings practical experience that can support efforts to protect all four tapir species.",
      "<strong>Your contribution will help us share knowledge, strengthen existing partnerships, and build new collaborations with the international conservation community. Please help the LTCI-IPÊ team get to Colombia in 2027 and bring the symposium's ideas and connections back to our work in Brazil.</strong>",
    ],
    p2Link: "LEARN MORE ABOUT THE LTCI-IPÊ ON OUR INSTAGRAM PROFILE",
    p3Tag: "03 / THE APPEAL",
    p3: [
      "In the video on this page, each team member shares what they hope to learn and contribute at the symposium. Meeting conservation professionals from different countries will help us exchange experiences, find solutions to shared challenges, and build lasting collaborations—while supporting our team's professional and personal growth.",
      '<span class="highlight-lead">Why do we need your help?</span><br />Sending five team members to the symposium is costly. Our estimated budget is <strong>6,500 US dollars</strong>, or <strong>1,300 dollars</strong> per person. This covers symposium registration, round-trip airfare to Cali, shared Airbnb accommodation, and meals. Every contribution brings us closer to covering these essential costs.',
      "We want you to be part of this journey, too! Supporters will receive daily updates on our team's participation, symposium sessions, and conversations with researchers. We will also share news on our social media channels, where we connect with around 16,000 followers on Instagram and 15,000 on Facebook.",
      "Every contribution brings us closer to Cali!",
      "We are deeply grateful to everyone who contributes, shares our campaign, or cheers us on as we work toward our goal.\n\nThank you for helping us make this journey possible!\n\n<strong>The LTCI-IPÊ Team</strong>",
    ],
    total: "CAMPAIGN TOTAL",
    totalValue: "US$6,500.00",
    covered: "AMOUNT RAISED",
    coveredValue: "US$0.00",
    needed: "STILL NEEDED",
    neededValue: "US$6,500.00",
    p3Button: "MAKE YOUR CONTRIBUTION HERE",
    teamTag: "04 / THE TEAM",
    teamVideoTag: "",
    teamVideoFallback: "Open video on Instagram",
    teamVideoDirect: "If the video does not appear, watch it directly on Instagram ↗",
    teamNames: [
      "Patrícia Medici",
      "Gabriela Medeiros de Pinho",
      "Raquel de Oliveira Alves",
      "Caroline Testa José",
      "Yuri Souza",
      "Mariana Iuksz",
    ],
    teamRoles: [
      "Coordinator",
      "Geneticist",
      "Journalist",
      "Veterinarian",
      "Data analyst",
      "Field biologist",
    ],
    teamMotivations: [
      "Coordinate the team’s participation and strengthen new conservation partnerships.",
      "Share genetic results to expand knowledge about tapirs.",
      "Bring tapir conservation to more people through communication.",
      "Contribute to the care, health and welfare of tapirs.",
      "Turn data into useful information for conservation.",
      "Improve field knowledge about tapirs and their habitats.",
    ],
    teamAlt: "Temporary portrait of a team member",
    footer: "LTCI-IPÊ · 9th INTERNATIONAL TAPIR SYMPOSIUM · CALI, COLOMBIA, 2027",
    back: "↑ BACK TO TOP",
    posterAlt:
      "Poster for the 9th International Tapir Symposium in Cali, Colombia",
    imageAlt: "Brazilian tapir in its natural habitat",
  },
};

const safeStorage = {
  get(key, fallback) {
    try { return window.localStorage.getItem(key) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); }
    catch { /* The page still works when storage is unavailable (for example, file://). */ }
  },
};
const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
let language =
  requestedLanguage === "pt" || requestedLanguage === "en"
    ? requestedLanguage
    : safeStorage.get("incab-language", "pt");
let activePanel = Math.min(3, Math.max(0, Number(safeStorage.get("incab-panel", "0")) || 0));
const app = document.querySelector("#app");
const paragraphs = (items, className = "", highlightIndex = -1) =>
  items
    .map(
      (text, index) =>
        `<p class="${index === highlightIndex ? "highlight" : className}">${text.replaceAll("\n", "<br />")}</p>`,
    )
    .join("");

function formatCampaignAmount(value) {
  const numberLocale = language === "pt" ? "pt-BR" : "en-US";
  const formatted = new Intl.NumberFormat(numberLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  return language === "pt" ? `R$ ${formatted}` : `US$${formatted}`;
}

function renderCampaignAmounts() {
  const total = language === "pt" ? CAMPAIGN_TOTAL_BRL : CAMPAIGN_TOTAL_USD;
  const raised = language === "pt" ? AMOUNT_RAISED_BRL : AMOUNT_RAISED_USD;
  const amountNodes = document.querySelectorAll("[data-campaign-amount]");
  amountNodes.forEach((node) => {
    const amountType = node.dataset.campaignAmount;
    const amount =
      amountType === "raised"
        ? raised
        : amountType === "needed"
          ? Math.max(0, total - raised)
          : total;
    node.textContent = formatCampaignAmount(amount);
  });
}

function processInstagramEmbed() {
  const scriptId = "instagram-embed-script";
  const existingScript = document.getElementById(scriptId);
  if (existingScript) {
    window.instgrm?.Embeds?.process();
    return;
  }
  const script = document.createElement("script");
  script.id = scriptId;
  script.async = true;
  script.src = "https://www.instagram.com/embed.js";
  script.onload = () => window.instgrm?.Embeds?.process();
  document.body.append(script);
}

function render() {
  const t = copy[language];
  const paypalUrl = PAYPAL_URLS[language];
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  document.title = "INCAB-IPÊ - Colombia, 2027";
  const teamCards = t.teamRoles
    .map(
      (role, index) =>
        `<article class="team-card"><div class="team-photo"><img data-photo="team-${index + 1}" src="${teamImages[index]}" alt="${t.teamNames[index]} — ${role}" loading="lazy" /></div><div class="team-card-copy"><h3>${t.teamNames[index]}</h3><p class="team-role">${role}</p><p class="team-motivation">“${t.teamMotivations[index]}”</p></div></article>`,
    )
    .join("");
  app.innerHTML = `
    <header class="topbar"><div class="topbar-actions"><a class="topbar-official" href="${SYMPOSIUM_URL}" target="_blank" rel="noreferrer">${t.official}<span class="button-arrow" aria-hidden="true">&#8599;&#65038;</span></a><a class="topbar-paypal paypal-pulse" href="${paypalUrl}" target="_blank" rel="noreferrer">${t.p3Button}<span class="button-arrow" aria-hidden="true">&#8599;&#65038;</span></a><button id="language-toggle" class="language-link" type="button" aria-label="${t.switchLabel}">${t.language}</button></div></header>
    <main id="top">
      <section class="hero"><div class="hero-photo-grid"><figure class="hero-photo hero-photo-feature"><img data-photo="hero-aerial" src="./assets/anta_aero.jpg" alt="${t.heroAerialAlt}" /><div class="hero-overlay"><div class="hero-text-box"><p class="eyebrow">${t.eyebrow}</p><h1>${t.heroTitle}</h1><div class="hero-facts"><span>${t.date}</span><span>${t.place}</span></div><a class="support-button paypal-pulse" href="${paypalUrl}" target="_blank" rel="noreferrer">${t.donate} <span class="button-arrow" aria-hidden="true">&#8599;&#65038;</span></a></div></div></figure><figure class="hero-photo hero-photo-side"><img data-photo="hero-group-2024" src="./assets/team.jpg" alt="${t.heroPhotoCaption}" /><figcaption>${t.heroPhotoCaption}</figcaption></figure></div></section>
      <nav class="panel-nav" aria-label="${language === "pt" ? "Navegação da campanha" : "Campaign navigation"}">${t.panelLabels.map((label, index) => `<button class="panel-tab ${index === activePanel ? "active" : ""}" data-panel="${index}" type="button"><span>0${index + 1}</span>${label}</button>`).join("")}</nav>
      <section class="panel-stage">
        <article id="panel-0" class="campaign-panel panel-light"><div class="panel-visual poster-visual"><img data-photo="panel-01-poster" src="${panelImages[0]}" alt="${t.posterAlt}" /></div><div class="panel-content"><p class="section-tag">${t.p1Tag}</p>${paragraphs(t.p1, "letter-paragraph")}<p class="letter-paragraph"><strong>${t.p1Highlight}</strong></p><a class="text-link" href="${SYMPOSIUM_URL}" target="_blank" rel="noreferrer">${t.p1Link} <span class="button-arrow" aria-hidden="true">&#8599;&#65038;</span></a></div><div class="panel-side-visual"><div class="pinned-photo"><img data-photo="panel-01-group-2024" src="./assets/tapir_simp_2024.jpeg" alt="${t.symposiumPhotoCaption}" /><p class="pinned-caption">${t.symposiumPhotoCaption}</p></div></div></article>
        <article id="panel-1" class="campaign-panel panel-green"><div class="panel-visual photo-visual"><img data-photo="panel-02-image" src="${panelImages[1]}" alt="${t.imageAlt}" /></div><div class="panel-content"><p class="section-tag">${t.p2Tag}</p>${paragraphs(t.p2, "letter-paragraph")}<a class="text-link" href="${INCAB_URL}" target="_blank" rel="noreferrer">${t.p2Link} <span class="button-arrow" aria-hidden="true">&#8599;&#65038;</span></a></div></article>
        <article id="panel-2" class="campaign-panel panel-lime"><div class="panel-visual photo-visual"><img data-photo="panel-03-image" src="${panelImages[2]}" alt="${t.imageAlt}" /></div><div class="panel-content"><div class="campaign-copy"><p class="section-tag">${t.p3Tag}</p>${paragraphs(t.p3, "letter-paragraph", 1)}</div><div class="team-video">${t.teamVideoTag ? `<p class="team-video-tag">${t.teamVideoTag}</p>` : ""}<div class="team-video-frame"><blockquote class="instagram-media" data-instgrm-permalink="${INSTAGRAM_VIDEO_URL}" data-instgrm-version="14"><a href="${INSTAGRAM_VIDEO_URL}" target="_blank" rel="noreferrer">${t.teamVideoFallback}</a></blockquote><a class="instagram-direct-link" href="${INSTAGRAM_VIDEO_URL}" target="_blank" rel="noopener noreferrer">${t.teamVideoDirect}</a></div></div><div class="goal-grid"><div><span>${t.total}</span><strong data-campaign-amount="total">${t.totalValue}</strong></div><div><span>${t.covered}</span><strong data-campaign-amount="raised">${t.coveredValue}</strong></div><div><span>${t.needed}</span><strong data-campaign-amount="needed">${t.neededValue}</strong></div></div><a class="support-button dark-button paypal-pulse" href="${paypalUrl}" target="_blank" rel="noreferrer">${t.p3Button}<span class="button-arrow" aria-hidden="true">&#8599;&#65038;</span></a></div></article>
        <article id="panel-3" class="team-panel"><div class="team-panel-header"><div><p class="section-tag">${t.teamTag}</p></div></div><div class="team-grid">${teamCards}</div></article>
      </section>
      <footer class="footer"><span>${t.footer}</span><a href="#top">${t.back}</a></footer>
    </main>`;
  processInstagramEmbed();
  renderCampaignAmounts();

  const updateActiveTab = (index) => {
    activePanel = index;
    safeStorage.set("incab-panel", activePanel);
    document
      .querySelectorAll(".panel-tab")
      .forEach((tab) =>
        tab.classList.toggle("active", Number(tab.dataset.panel) === index),
      );
  };
  const showPanel = (index) => {
    updateActiveTab(index);
    document
      .getElementById(`panel-${index}`)
      .scrollIntoView({ behavior: "smooth", block: "start" });
  };
  document.querySelector("#language-toggle").addEventListener("click", () => {
    language = language === "pt" ? "en" : "pt";
    safeStorage.set("incab-language", language);
    render();
  });
  document
    .querySelectorAll(".panel-tab")
    .forEach((button) =>
      button.addEventListener("click", () =>
        showPanel(Number(button.dataset.panel)),
      ),
    );
  document.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      if (id === "panel-2") {
        event.preventDefault();
        showPanel(2);
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }),
  );
  const panelObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          updateActiveTab(Number(entry.target.id.replace("panel-", "")));
      }),
    { rootMargin: "-18% 0px -62% 0px", threshold: 0 },
  );
  document
    .querySelectorAll(".campaign-panel, .team-panel")
    .forEach((panel) => panelObserver.observe(panel));
}

render();
