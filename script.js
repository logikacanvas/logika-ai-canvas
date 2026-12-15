const ARTICLES = [
  {
    id: "finsight-articles",
    title: "How I Built a Voice-First AI App for Senior Citizens",
    category: "VOICE-FIRST AI + BUILD STORY",
    description: "From identifying an everyday problem to building and deploying a voice-first AI application.",
    parts: [
      {label: "Part 1", url: "https://medium.com/logika-ai-canvas/how-i-built-a-voice-first-ai-app-for-senior-citizens-part-1-eee6f41a22c3"},
      {label: "Part 2", url: "https://medium.com/logika-ai-canvas/how-i-built-a-voice-first-ai-app-for-senior-citizens-part-2-867905a369c9?sk=db93affc0165c1771f9cdf75cd01467d"}
    ]
  },
  {
    id: "pm-articles",
    title: "Building an AI Project Manager Agent",
    category: "AI AGENTS + PROJECT MANAGEMENT",
    description: "From a local AI workflow to automated project reporting with Asana, n8n and Slack, and a more deterministic architecture.",
    parts: [
      {label: "Part 1", url: "https://medium.com/logika-ai-canvas/how-i-built-an-ai-project-manager-agent-using-free-tools-part-1-925b752d548c"},
      {label: "Part 2", url: "https://medium.com/logika-ai-canvas/how-to-automate-project-management-tasks-using-ai-part-2-af8a0d8fcf9b"},
      {label: "Part 3", url: "https://medium.com/logika-ai-canvas/inside-my-ai-project-manager-agent-part-3-75105c41c052"}
    ]
  },
  {
    title: "AI-First Transformation: How to Redesign Work Around Humans and AI Agents",
    category: "AI TRANSFORMATION + FRAMEWORKS",
    description: "Exploring BCG’s Deploy, Reshape and Invent framework to move beyond AI adoption and rethink how work gets done.",
    parts: [
      {label: "Read article", url: "https://medium.com/logika-ai-canvas/ai-first-transformation-how-to-redesign-work-around-humans-and-ai-agents-ba021da3f683"}
    ]
  }
];

// Keep the existing card art and responsive grid. Each part is an independent link.
const container = document.getElementById("latest-insights");
if (container) {
  const articleStyles = document.createElement("style");
  articleStyles.textContent = `
    #latest-insights .article-meta{justify-content:flex-start;align-items:center;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:16px}
    #latest-insights .article-part-link{display:inline-flex;align-items:center;justify-content:center;min-height:36px;box-sizing:border-box;padding:7px 11px;border:1px solid #86ace9;border-radius:8px;background:#fff;color:#0c52c9;font-size:12px;font-weight:700;line-height:1.25;text-decoration:none;white-space:nowrap}
    #latest-insights .article-part-link:hover{background:#edf5ff;border-color:#458fea}
    #latest-insights .article-part-link:focus-visible{outline:2px solid #1268ee;outline-offset:3px}
    @media(max-width:760px){#latest-insights .article-part-link{min-height:44px;padding:9px 12px;font-size:13px}}
  `;
  document.head.appendChild(articleStyles);
  ARTICLES.forEach(article => {
    const card = document.createElement("article");
    card.className = "article-card";
    if (article.id) card.id = article.id;
    const art = document.createElement("span");
    art.className = "article-art";
    art.setAttribute("aria-hidden", "true");
    const category = document.createElement("p");
    category.className = "micro";
    category.textContent = article.category;
    const title = document.createElement("h3");
    title.textContent = article.title;
    const description = document.createElement("p");
    description.textContent = article.description;
    const links = document.createElement("div");
    links.className = "article-meta";
    article.parts.forEach(part => {
      const link = document.createElement("a");
      link.className = "article-part-link";
      link.href = part.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = part.label + " →";
      link.setAttribute("aria-label", part.label + ": " + article.title + " (opens in a new tab)");
      links.appendChild(link);
    });
    card.append(art, category, title, description, links);
    container.appendChild(card);
  });
}

const navLinks=[...document.querySelectorAll(".main-nav a[data-section]")];
const sections=navLinks.map(a=>document.getElementById(a.dataset.section)).filter(Boolean);
const setActive=()=>{
  const y=window.scrollY+120;
  let current="";
  for(const section of sections){
    if(section.offsetTop<=y) current=section.id;
  }
  navLinks.forEach(a=>a.classList.toggle("active",a.dataset.section===current));
};
window.addEventListener("scroll",setActive,{passive:true});
setActive();

const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menu?.addEventListener("click",()=>{
  const isOpen=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(isOpen));
});
navLinks.forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");
  menu?.setAttribute("aria-expanded","false");
}));
// Prevent saved anchors and browser scroll restoration from opening V3 mid-page.
// Direct navigation and reload always start at the hero; intentional clicks scroll below.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const resetInitialScroll = () => {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
};
resetInitialScroll();
window.addEventListener('pageshow', resetInitialScroll);
window.addEventListener('load', resetInitialScroll, { once: true });

// Delegate navigation for Safari, WhatsApp's in-app browser and desktop browsers.
// Do not persist hashes: reloading the preview must start from the hero.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const header = document.getElementById('site-header');
  const offset = header?.getBoundingClientRect().height || 0;
  const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
  nav?.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top, left: 0, behavior: 'instant' });
  setActive();
});


// Mobile-only hero navigation: handle taps before the shared anchor handler.
// Keep desktop navigation unchanged.
document.querySelectorAll('.hero-actions a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    if (!window.matchMedia('(max-width: 760px)').matches) return;
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    const offset = document.getElementById('site-header')?.getBoundingClientRect().height || 0;
    const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
    window.scrollTo({ top, left: 0, behavior: 'instant' });
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    setActive();
  }, true);
});
