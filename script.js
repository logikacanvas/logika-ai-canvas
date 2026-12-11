const ARTICLES = [
  {
    title: "How I Built a Voice-First AI App for Senior Citizens. Part 1",
    category: "VOICE-FIRST AI + BUILD STORY",
    description: "From an everyday problem to a working AI prototype at the Build for Bharat hackathon.",
    displayDate: "Dec 2026",
    readTime: "6 min read",
    url: "https://medium.com/logika-ai-canvas/how-i-built-a-voice-first-ai-app-for-senior-citizens-part-1-eee6f41a22c3"
  },
  {
    title: "Inside My AI Project Manager Agent. Part 3",
    category: "AI AGENTS + PROJECT MANAGEMENT",
    description: "From LLM-centric thinking to a more deterministic architecture.",
    displayDate: "Oct 13, 2026",
    readTime: "5 min read",
    url: "https://medium.com/logika-ai-canvas/inside-my-ai-project-manager-agent-part-3-75105c41c052"
  },
  {
    title: "How to Automate Project Management Tasks Using AI. Part 2",
    category: "AI AGENTS + PROJECT MANAGEMENT",
    description: "From Asana tasks to AI analysis and Slack updates.",
    displayDate: "Oct 5, 2026",
    readTime: "7 min read",
    url: "https://medium.com/logika-ai-canvas/how-to-automate-project-management-tasks-using-ai-part-2-af8a0d8fcf9b"
  }
];

const container = document.getElementById("latest-insights");
ARTICLES.forEach(article => {
  const card = document.createElement("a");
  card.className = "article-card";
  card.href = article.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.innerHTML = `
    <span class="article-art" aria-hidden="true"></span>
    <p class="micro">${article.category}</p>
    <h3>${article.title}</h3>
    <p>${article.description}</p>
    <div class="article-meta">
      <span>${article.readTime} · ${article.displayDate}</span>
      <b>Read article →</b>
    </div>`;
  container?.appendChild(card);
});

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
