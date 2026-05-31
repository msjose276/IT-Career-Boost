const STORAGE_KEY = "it-career-boost-state-v1";
const SESSION_KEY = "it-career-boost-session";
const TOKEN_KEY = "it-career-boost-api-token";
const THEME_KEY = "it-career-boost-theme";
const API_BASE_KEY = "it-career-boost-api-base";
const PRODUCTION_API_BASE = "https://it-career-boost-backend-production.up.railway.app/api";
const LOCAL_API_BASE = "http://127.0.0.1:8080/api";
const IS_LOCAL_APP = ["localhost", "127.0.0.1"].includes(location.hostname);
const API_BASE = IS_LOCAL_APP ? LOCAL_API_BASE : localStorage.getItem(API_BASE_KEY) || PRODUCTION_API_BASE;
const ADMIN_PATH = "mateusjose";
const ADMIN_HASH = `#/${ADMIN_PATH}`;

const imageFor = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=80`;

const seedCategories = [
  { id: "software-engineering", name: "Software Engineering", description: "Technical growth, architecture, code quality, and influence." },
  { id: "product-management", name: "Product Management", description: "Strategy, discovery, prioritization, and cross-functional leadership." },
  { id: "engineering-management", name: "Engineering Management", description: "Team building, coaching, performance, hiring, and delivery health." },
  { id: "leadership", name: "Leadership", description: "Communication, executive presence, stakeholder trust, and change leadership." },
  { id: "cloud-computing", name: "Cloud Computing", description: "Cloud skills, platform thinking, reliability, and cost-aware architecture." },
  { id: "devops", name: "DevOps", description: "Delivery systems, automation, incident response, and operational excellence." },
  { id: "cybersecurity", name: "Cybersecurity", description: "Security careers, risk communication, governance, and practical controls." },
  { id: "data-engineering", name: "Data Engineering", description: "Data platforms, reliability, quality, and analytics enablement." },
  { id: "artificial-intelligence", name: "Artificial Intelligence", description: "AI careers, responsible adoption, and applied learning paths." },
  { id: "career-growth", name: "Career Growth", description: "Promotion, personal brand, networking, salary, and long-term career design." },
  { id: "interview-preparation", name: "Interview Preparation", description: "Resume, portfolio, system design, behavioral interviews, and negotiation." },
  { id: "communication-skills", name: "Communication Skills", description: "Writing, presenting, feedback, alignment, and difficult conversations." }
];

const seedTags = [
  "Career Tips",
  "Promotion",
  "Resume",
  "Interview",
  "Leadership",
  "Networking",
  "Salary Negotiation",
  "Product Strategy",
  "Stakeholder Management",
  "Team Leadership",
  "Performance Reviews",
  "System Design",
  "Cloud",
  "AI"
].map((name) => ({ id: slugify(name), name }));

const seedArticles = [
  {
    id: crypto.randomUUID(),
    title: "How to Get Promoted as a Software Engineer",
    slug: "how-to-get-promoted-as-a-software-engineer",
    summary: "A practical promotion plan for engineers who want clearer scope, stronger evidence, and better conversations with leadership.",
    category: "software-engineering",
    tags: ["Promotion", "Career Tips", "Leadership"],
    author: "Maya Chen",
    status: "published",
    publishedAt: "2026-05-14",
    scheduledAt: "",
    views: 18420,
    featured: true,
    editorPick: true,
    image: imageFor("photo-1552664730-d307ca884978"),
    seoTitle: "How to Get Promoted as a Software Engineer",
    seoDescription: "Build a promotion case with impact evidence, scope growth, and aligned manager conversations.",
    content: `
      <p>Promotion is rarely a reward for being busy. It is usually a decision about whether your current scope already looks like the next level.</p>
      <h2>Start with the level rubric</h2>
      <p>Translate the rubric into behaviors you can show. For a mid-level engineer, that may mean owning features independently. For a senior engineer, it may mean reducing ambiguity, mentoring others, and improving systems beyond your own tickets.</p>
      <h2>Build an evidence file</h2>
      <p>Capture measurable wins every week: latency reduced, incidents prevented, onboarding time improved, launch risk removed, or customer impact created. Keep the language plain enough that a director outside your team can understand it.</p>
      <blockquote>Promotions become easier when your manager is not inventing your case from memory during calibration.</blockquote>
      <h2>Ask for the gap, not the title</h2>
      <p>In one-on-ones, ask what evidence is still missing for the next level. Then turn that answer into a small plan with visible milestones.</p>
    `
  },
  {
    id: crypto.randomUUID(),
    title: "Technical Leadership Without a Management Title",
    slug: "technical-leadership-without-a-management-title",
    summary: "Influence teams through clarity, high-leverage decisions, and calm execution without becoming a people manager.",
    category: "leadership",
    tags: ["Leadership", "Stakeholder Management", "Career Tips"],
    author: "Jordan Patel",
    status: "published",
    publishedAt: "2026-05-08",
    scheduledAt: "",
    views: 14300,
    featured: true,
    editorPick: false,
    image: imageFor("photo-1556761175-b413da4baf72"),
    seoTitle: "Technical Leadership Without Management",
    seoDescription: "A guide for engineers who want influence without formal people management authority.",
    content: `
      <p>Technical leadership is the ability to improve decisions and outcomes beyond your own keyboard. A title can help, but it is not the source of the work.</p>
      <h2>Create decision quality</h2>
      <p>Write down tradeoffs, make risks visible, and help teams choose a reversible path when certainty is impossible.</p>
      <h2>Make others faster</h2>
      <p>Review designs early, remove confusing standards, and document hard-won context. The best technical leaders lower the coordination cost around them.</p>
      <h2>Stay close to delivery</h2>
      <p>Influence is strongest when people trust your judgment and your willingness to help ship. Pair strategic clarity with practical follow-through.</p>
    `
  },
  {
    id: crypto.randomUUID(),
    title: "Transitioning from Engineer to Engineering Manager",
    slug: "transitioning-from-engineer-to-engineering-manager",
    summary: "What changes when your primary output becomes team performance, decision flow, and people growth.",
    category: "engineering-management",
    tags: ["Team Leadership", "Performance Reviews", "Leadership"],
    author: "Alex Rivera",
    status: "published",
    publishedAt: "2026-04-28",
    scheduledAt: "",
    views: 11760,
    featured: true,
    editorPick: true,
    image: imageFor("photo-1521737604893-d14cc237f11d"),
    seoTitle: "Engineer to Engineering Manager Transition",
    seoDescription: "Learn the mindset and operating habits needed for a successful move into engineering management.",
    content: `
      <p>The first management role often feels strange because your calendar gets full while your direct code output drops. That is normal.</p>
      <h2>Redefine your output</h2>
      <p>Your work now shows up as healthier planning, clearer priorities, stronger engineers, fewer surprises, and better cross-functional trust.</p>
      <h2>Protect one-on-ones</h2>
      <p>Use one-on-ones to understand energy, blockers, goals, feedback, and growth. Status belongs in tools; coaching belongs in conversation.</p>
      <h2>Keep technical credibility current</h2>
      <p>You do not need to be the best coder on the team, but you need enough system context to ask sharp questions and make responsible tradeoffs.</p>
    `
  },
  {
    id: crypto.randomUUID(),
    title: "Salary Negotiation for Technology Professionals",
    slug: "salary-negotiation-for-technology-professionals",
    summary: "A calm, evidence-based approach to compensation conversations that protects trust and increases upside.",
    category: "career-growth",
    tags: ["Salary Negotiation", "Career Tips", "Networking"],
    author: "Nina Brooks",
    status: "published",
    publishedAt: "2026-04-16",
    scheduledAt: "",
    views: 20340,
    featured: false,
    editorPick: true,
    image: imageFor("photo-1554224155-6726b3ff858f"),
    seoTitle: "Salary Negotiation for Tech Careers",
    seoDescription: "Prepare compensation conversations with market data, impact evidence, and collaborative framing.",
    content: `
      <p>Negotiation is not a confrontation. It is a business conversation about scope, market value, and mutual fit.</p>
      <h2>Gather three forms of evidence</h2>
      <p>Use market ranges, your demonstrated impact, and competing opportunities where appropriate. One data point is interesting; three make a case.</p>
      <h2>Ask with range and rationale</h2>
      <p>State the range you are targeting, explain why it is aligned with the role, and leave room for the other side to solve the package creatively.</p>
      <h2>Consider the full package</h2>
      <p>Base salary matters, but equity, bonus, growth path, remote flexibility, learning budget, and scope can change the real value of an offer.</p>
    `
  },
  {
    id: crypto.randomUUID(),
    title: "Product Strategy Fundamentals for New PMs",
    slug: "product-strategy-fundamentals-for-new-pms",
    summary: "A simple operating model for connecting customer problems, business goals, bets, and measurable outcomes.",
    category: "product-management",
    tags: ["Product Strategy", "Stakeholder Management", "Leadership"],
    author: "Priya Shah",
    status: "published",
    publishedAt: "2026-03-29",
    scheduledAt: "",
    views: 9240,
    featured: false,
    editorPick: false,
    image: imageFor("photo-1551836022-d5d88e9218df"),
    seoTitle: "Product Strategy Fundamentals",
    seoDescription: "Learn how product managers can connect customer problems, business outcomes, and focused bets.",
    content: `
      <p>Good strategy says what you will do, what you will not do, and why that choice has leverage now.</p>
      <h2>Start with a sharp diagnosis</h2>
      <p>Name the customer problem and the business constraint. Vague strategy creates endless prioritization arguments.</p>
      <h2>Choose a small number of bets</h2>
      <p>Each bet should have a hypothesis, a target metric, and a learning plan. Strategy without learning is just a roadmap with confidence theater.</p>
      <h2>Repeat the narrative</h2>
      <p>Teams need to hear the same strategic logic many times before it becomes a shared decision-making tool.</p>
    `
  },
  {
    id: crypto.randomUUID(),
    title: "Building a Career Development Plan That Actually Moves",
    slug: "building-a-career-development-plan-that-actually-moves",
    summary: "Turn vague growth goals into a quarterly plan with skills, projects, feedback loops, and visible outcomes.",
    category: "career-growth",
    tags: ["Career Tips", "Promotion", "Resume"],
    author: "Sam Okafor",
    status: "draft",
    publishedAt: "",
    scheduledAt: "",
    views: 0,
    featured: false,
    editorPick: false,
    image: imageFor("photo-1497366811353-6870744d04b2"),
    seoTitle: "Career Development Plan for Tech Professionals",
    seoDescription: "Create a practical quarterly career plan that leads to visible professional growth.",
    content: `
      <p>A useful career plan is small enough to execute and specific enough to create feedback.</p>
      <h2>Pick one outcome</h2>
      <p>Choose a meaningful next step: promotion readiness, stronger interviewing, broader influence, or a role transition.</p>
      <h2>Attach practice to real work</h2>
      <p>Growth accelerates when the skill you are building is tied to a project people already care about.</p>
    `
  }
];

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function readState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const initial = {
      articles: seedArticles,
      categories: seedCategories,
      tags: seedTags,
      searches: [],
      deletedArticles: []
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(stored);
}

function writeState(nextState) {
  const normalized = {
    articles: nextState.articles || [],
    categories: nextState.categories || [],
    tags: nextState.tags || [],
    searches: nextState.searches || nextState.recentSearches || [],
    deletedArticles: nextState.deletedArticles || []
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
}

let state = readState();
const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
let apiAvailable = false;
const reader = {
  chunks: [],
  index: 0,
  isPlaying: false,
  isPaused: false,
  voiceName: "",
  rate: 1
};

async function apiRequest(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.auth) {
    const token = sessionStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API request failed with ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

async function loadPublicState() {
  try {
    const nextState = await apiRequest("/state");
    apiAvailable = true;
    state = { ...nextState, searches: [], deletedArticles: [] };
    writeState(state);
  } catch (error) {
    apiAvailable = false;
    state = readState();
    showToast("Using local content because the API is unavailable.");
  }
}

async function loadAdminState() {
  const nextState = await apiRequest("/admin/state", { auth: true });
  apiAvailable = true;
  state = { ...nextState, searches: state.searches || [], deletedArticles: [] };
  writeState(state);
}

function isAdmin() {
  return sessionStorage.getItem(SESSION_KEY) === "true" && Boolean(sessionStorage.getItem(TOKEN_KEY));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function newsletterSection(source) {
  const inputId = `newsletterEmail-${slugify(source) || "website"}`;
  return `
    <section class="newsletter-band">
      <div class="section newsletter-shell">
        <div>
          <p class="eyebrow">Newsletter</p>
          <h2>Get practical career moves in your inbox.</h2>
          <p class="lead">A short weekly note with article highlights, interview prep, leadership prompts, and useful IT career resources.</p>
        </div>
        <form class="newsletter-form" data-newsletter-form>
          <input type="hidden" name="source" value="${escapeHtml(source)}">
          <div class="field">
            <label for="${inputId}">Email address</label>
            <input id="${inputId}" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
          </div>
          <button class="button primary" type="submit">Subscribe</button>
          <p class="muted">No spam. Unsubscribe anytime.</p>
          <p class="newsletter-feedback" data-newsletter-feedback role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  `;
}

function bindNewsletterForms() {
  document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const email = String(data.get("email") || "").trim().toLowerCase();
      const source = String(data.get("source") || location.hash || "website");
      const button = form.querySelector("button");
      const feedback = form.querySelector("[data-newsletter-feedback]");
      form.classList.remove("subscribed");
      form.querySelector("[data-newsletter-confirmation]")?.remove();
      if (feedback) {
        feedback.textContent = "";
        feedback.dataset.state = "";
      }
      button.disabled = true;
      button.textContent = "Subscribing...";

      let subscription;
      try {
        subscription = await apiRequest("/newsletter/subscriptions", {
          method: "POST",
          body: { email, source }
        });
      } catch (error) {
        if (feedback) {
          feedback.textContent = "We could not subscribe you right now. Please try again.";
          feedback.dataset.state = "warning";
        }
        showToast("Newsletter signup failed. Please try again.");
        button.disabled = false;
        button.textContent = "Subscribe";
        return;
      }

      const subscribedEmail = subscription?.email || email;
      form.reset();
      if (feedback) {
        feedback.textContent = "You are subscribed. Check your inbox for future IT Career Boost updates.";
        feedback.dataset.state = "success";
      }
      form.insertAdjacentHTML("beforeend", `
        <div class="newsletter-confirmation" data-newsletter-confirmation>
          <strong>Subscribed</strong>
          <span>Thanks. You will receive future IT Career Boost updates at ${escapeHtml(subscribedEmail)}.</span>
        </div>
      `);
      form.classList.add("subscribed");
      showToast("You are subscribed.");
      button.disabled = false;
      button.textContent = "Subscribe";
    });
  });
}

function getPublishedArticles() {
  return state.articles.filter((article) => article.status === "published");
}

function getCategoryName(id) {
  return state.categories.find((category) => category.id === id)?.name || "Uncategorized";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function articleReadingTime(article) {
  const words = article.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.ceil(words / 220))} min read`;
}

function formatDate(value) {
  if (!value) return "Unpublished";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function updateSeo(title = "IT Career Boost", description = "Actionable career growth resources for technology professionals.") {
  document.title = title;
  document.querySelector('meta[name="description"]').setAttribute("content", description);
}

function setActiveNav() {
  const hash = location.hash || "#/";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const target = link.getAttribute("href");
    const current = hash === target || (target !== "#/" && hash.startsWith(target));
    link.toggleAttribute("aria-current", current);
  });
}

function icon(name) {
  const icons = {
    arrow: "->",
    search: "⌕",
    plus: "+",
    edit: "✎",
    chart: "▥",
    share: "↗",
    play: "▶",
    pause: "Ⅱ",
    stop: "■"
  };
  return `<span aria-hidden="true">${icons[name] || ""}</span>`;
}

function stopReader() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  reader.isPlaying = false;
  reader.isPaused = false;
  reader.index = 0;
}

function articleToSpeechChunks(article) {
  const container = document.createElement("div");
  container.innerHTML = article.content;
  const text = [
    article.title,
    article.summary,
    ...Array.from(container.querySelectorAll("h2, h3, p, li, blockquote")).map((node) => node.textContent.trim())
  ]
    .join(". ")
    .replace(/\s+/g, " ")
    .trim();
  return text.match(/.{1,220}(?:\s|$)/g)?.map((chunk) => chunk.trim()).filter(Boolean) || [];
}

function readerVoices() {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith("en"));
}

function updateReaderUi() {
  const status = document.querySelector("[data-reader-status]");
  const playButton = document.querySelector("[data-reader-play]");
  const pauseButton = document.querySelector("[data-reader-pause]");
  const stopButton = document.querySelector("[data-reader-stop]");
  const progress = document.querySelector("[data-reader-progress]");
  const percent = reader.chunks.length ? Math.round((reader.index / reader.chunks.length) * 100) : 0;

  if (status) {
    status.textContent = reader.isPlaying
      ? reader.isPaused ? "Paused" : "Reading"
      : "Ready";
  }
  if (playButton) playButton.innerHTML = reader.isPaused ? `${icon("play")} Resume` : `${icon("play")} Listen`;
  if (pauseButton) pauseButton.disabled = !reader.isPlaying || reader.isPaused;
  if (stopButton) stopButton.disabled = !reader.isPlaying && reader.index === 0;
  if (progress) progress.style.width = `${percent}%`;
}

function speakReaderChunk() {
  if (!reader.isPlaying || reader.isPaused || reader.index >= reader.chunks.length) {
    if (reader.index >= reader.chunks.length) {
      reader.isPlaying = false;
      reader.index = 0;
    }
    updateReaderUi();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(reader.chunks[reader.index]);
  const selectedVoice = readerVoices().find((voice) => voice.name === reader.voiceName);
  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.rate = reader.rate;
  utterance.onend = () => {
    reader.index += 1;
    updateReaderUi();
    speakReaderChunk();
  };
  utterance.onerror = () => {
    reader.isPlaying = false;
    reader.isPaused = false;
    updateReaderUi();
    showToast("Audio reader stopped.");
  };
  window.speechSynthesis.speak(utterance);
  updateReaderUi();
}

function renderReaderControls(article) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    return `
      <div class="card card-body reader-card">
        <h3>Audio Reader</h3>
        <p class="muted">Audio playback is not available in this browser.</p>
      </div>
    `;
  }

  const voices = readerVoices();
  return `
    <div class="card card-body reader-card">
      <div class="reader-head">
        <div>
          <h3>Audio Reader</h3>
          <p class="muted">${articleReadingTime(article)} · <span data-reader-status>Ready</span></p>
        </div>
      </div>
      <div class="reader-progress" aria-hidden="true"><span data-reader-progress></span></div>
      <div class="reader-controls">
        <button class="button primary" type="button" data-reader-play>${icon("play")} Listen</button>
        <button class="button" type="button" data-reader-pause disabled>${icon("pause")} Pause</button>
        <button class="button ghost" type="button" data-reader-stop disabled>${icon("stop")} Stop</button>
      </div>
      <div class="reader-settings">
        <div class="field">
          <label for="readerRate">Speed</label>
          <select id="readerRate" data-reader-rate>
            <option value="0.85">0.85x</option>
            <option value="1" selected>1x</option>
            <option value="1.15">1.15x</option>
            <option value="1.3">1.3x</option>
          </select>
        </div>
        <div class="field">
          <label for="readerVoice">Voice</label>
          <select id="readerVoice" data-reader-voice>
            <option value="">Default</option>
            ${voices.map((voice) => `<option value="${escapeHtml(voice.name)}">${escapeHtml(voice.name)}</option>`).join("")}
          </select>
        </div>
      </div>
    </div>
  `;
}

function bindReaderControls(article) {
  const playButton = document.querySelector("[data-reader-play]");
  if (!playButton) return;

  reader.chunks = articleToSpeechChunks(article);
  reader.index = 0;
  reader.isPlaying = false;
  reader.isPaused = false;
  reader.voiceName = document.querySelector("[data-reader-voice]")?.value || "";
  reader.rate = Number(document.querySelector("[data-reader-rate]")?.value || 1);
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      const voiceSelect = document.querySelector("[data-reader-voice]");
      if (!voiceSelect || voiceSelect.options.length > 1) return;
      voiceSelect.insertAdjacentHTML("beforeend", readerVoices()
        .map((voice) => `<option value="${escapeHtml(voice.name)}">${escapeHtml(voice.name)}</option>`)
        .join(""));
    };
  }

  playButton.addEventListener("click", () => {
    if (!reader.chunks.length) return showToast("No article text available to read.");
    if (reader.isPaused) {
      reader.isPaused = false;
      window.speechSynthesis.resume();
      updateReaderUi();
      return;
    }
    stopReader();
    reader.chunks = articleToSpeechChunks(article);
    reader.isPlaying = true;
    reader.rate = Number(document.querySelector("[data-reader-rate]")?.value || 1);
    reader.voiceName = document.querySelector("[data-reader-voice]")?.value || "";
    speakReaderChunk();
  });

  document.querySelector("[data-reader-pause]")?.addEventListener("click", () => {
    if (!reader.isPlaying) return;
    reader.isPaused = true;
    window.speechSynthesis.pause();
    updateReaderUi();
  });

  document.querySelector("[data-reader-stop]")?.addEventListener("click", () => {
    stopReader();
    updateReaderUi();
  });

  document.querySelector("[data-reader-rate]")?.addEventListener("change", (event) => {
    reader.rate = Number(event.currentTarget.value);
    if (reader.isPlaying) {
      const nextIndex = reader.index;
      window.speechSynthesis.cancel();
      reader.index = nextIndex;
      reader.isPlaying = true;
      reader.isPaused = false;
      speakReaderChunk();
    }
  });

  document.querySelector("[data-reader-voice]")?.addEventListener("change", (event) => {
    reader.voiceName = event.currentTarget.value;
    if (reader.isPlaying) {
      const nextIndex = reader.index;
      window.speechSynthesis.cancel();
      reader.index = nextIndex;
      reader.isPlaying = true;
      reader.isPaused = false;
      speakReaderChunk();
    }
  });

  updateReaderUi();
}

function articleCard(article) {
  return `
    <article class="card article-card">
      <img class="card-media" src="${article.image}" alt="" loading="lazy">
      <div class="card-body">
        <div class="meta">
          <span>${escapeHtml(getCategoryName(article.category))}</span>
          <span>${formatDate(article.publishedAt)}</span>
          <span>${articleReadingTime(article)}</span>
        </div>
        <h3>${escapeHtml(article.title)}</h3>
        <p>${escapeHtml(article.summary)}</p>
        <div class="pill-list">${article.tags.slice(0, 3).map((tag) => `<span class="pill">${escapeHtml(tag)}</span>`).join("")}</div>
        <a class="button ghost" href="#/article/${article.slug}">Read article ${icon("arrow")}</a>
      </div>
    </article>
  `;
}

function renderHome() {
  updateSeo();
  const published = getPublishedArticles();
  const featured = published.filter((article) => article.featured).slice(0, 3);
  const popular = [...published].sort((a, b) => b.views - a.views).slice(0, 3);
  const benefits = [
    "Career Growth Strategies",
    "Leadership Development",
    "Product Management Insights",
    "Engineering Management Guidance",
    "Interview Preparation",
    "Resume and Portfolio Improvement",
    "Networking Strategies",
    "Salary Negotiation Advice",
    "Technical Skill Development",
    "Personal Branding"
  ];

  app.innerHTML = `
    <section class="hero">
      <div class="hero-inner">
        <p class="eyebrow">Practical growth for technology careers</p>
        <h1>Build a tech career with clearer moves.</h1>
        <p class="lead">Actionable articles, leadership playbooks, interview guidance, and career systems for engineers, product managers, technical leaders, and people entering tech.</p>
        <div class="actions">
          <a class="button primary" href="#/articles">Explore Articles</a>
          <a class="button" href="#/search?category=career-growth">Start Learning</a>
          <a class="button ghost" href="#/search?q=promotion">View Career Tips</a>
        </div>
      </div>
      <div class="hero-preview" aria-label="Platform highlights">
        <div class="preview-tile"><strong>${published.length}</strong><span>published guides</span></div>
        <div class="preview-tile"><strong>${published.reduce((sum, article) => sum + article.views, 0).toLocaleString()}</strong><span>tracked reads</span></div>
        <div class="preview-tile"><strong>${state.categories.length}</strong><span>career paths</span></div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <p class="eyebrow">Highlights</p>
          <h2>Growth systems for modern IT roles.</h2>
        </div>
        <p>From individual contributor scope to management readiness, the platform is organized around work professionals can apply immediately.</p>
      </div>
      <div class="grid cols-4">
        ${benefits.map((item) => `<div class="card feature-card"><h3>${item}</h3><p>Focused guidance, examples, and next actions for measurable progress.</p></div>`).join("")}
      </div>
    </section>

    <section class="section tight">
      <div class="section-head">
        <div>
          <p class="eyebrow">Featured articles</p>
          <h2>Editor picks and trending reads.</h2>
        </div>
        <a class="button" href="#/articles">View all</a>
      </div>
      <div class="grid cols-3">${featured.map(articleCard).join("")}</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <p class="eyebrow">Most popular</p>
          <h2>What readers are using now.</h2>
        </div>
      </div>
      <div class="grid cols-3">${popular.map(articleCard).join("")}</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <p class="eyebrow">Categories</p>
          <h2>Browse by career direction.</h2>
        </div>
      </div>
      <div class="grid cols-4">
        ${state.categories
          .map(
            (category) => `
          <a class="card category-card" href="#/search?category=${category.id}">
            <h3>${escapeHtml(category.name)}</h3>
            <p>${escapeHtml(category.description)}</p>
          </a>`
          )
          .join("")}
      </div>
    </section>

    <section class="testimonial-band">
      <div class="section">
        <p class="eyebrow">Success stories</p>
        <blockquote class="quote">"The next version of this platform can feature reader outcomes, career transitions, and promotion stories from the IT Career Boost community."</blockquote>
        <p class="muted">Placeholder testimonial area ready for real customer proof.</p>
      </div>
    </section>

    ${newsletterSection("home")}

    <footer class="footer-band">
      <div class="section tight site-footer">
        <strong>IT Career Boost</strong>
        <div class="pill-list">
          <a href="#/about" class="pill">About</a>
          <a href="mailto:hello@itcareerboost.example" class="pill">Contact</a>
          <a href="#/privacy" class="pill">Privacy Policy</a>
          <a href="#/terms" class="pill">Terms of Service</a>
          <a href="https://www.linkedin.com" class="pill">LinkedIn</a>
        </div>
      </div>
    </footer>
  `;
  bindNewsletterForms();
}

function sortArticles(articles, sort) {
  const copy = [...articles];
  if (sort === "popular" || sort === "views") return copy.sort((a, b) => b.views - a.views);
  return copy.sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));
}

function readParams() {
  const query = (location.hash.split("?")[1] || "").trim();
  return new URLSearchParams(query);
}

function filterArticles(source, params) {
  const query = (params.get("q") || "").toLowerCase();
  const category = params.get("category") || "";
  const tag = params.get("tag") || "";
  return source.filter((article) => {
    const haystack = `${article.title} ${article.summary} ${article.content.replace(/<[^>]+>/g, " ")} ${getCategoryName(article.category)} ${article.tags.join(" ")}`.toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesCategory = !category || article.category === category;
    const matchesTag = !tag || article.tags.includes(tag);
    return matchesQuery && matchesCategory && matchesTag;
  });
}

function renderArticleList(searchMode = false) {
  const params = readParams();
  const sort = params.get("sort") || "newest";
  const page = Number(params.get("page") || 1);
  const perPage = 6;
  const filtered = sortArticles(filterArticles(getPublishedArticles(), params), sort);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  const title = searchMode ? "Search resources" : "Article library";
  updateSeo(`${title} | IT Career Boost`, "Search actionable career resources for technology professionals.");

  app.innerHTML = `
    <section class="section">
      <div class="section-head">
        <div>
          <p class="eyebrow">${searchMode ? "Search" : "Articles"}</p>
          <h1>${title}</h1>
          <p class="lead">${searchMode ? "Find guidance across titles, article content, categories, and tags." : "Browse practical career advice by category, tag, popularity, or publish date."}</p>
        </div>
      </div>
      <form class="filter-bar" data-filter-form>
        <div class="field span-2">
          <label for="q">Search</label>
          <input id="q" name="q" value="${escapeHtml(params.get("q") || "")}" placeholder="Promotion, resume, manager..." />
        </div>
        <div class="field">
          <label for="category">Category</label>
          <select id="category" name="category">
            <option value="">All categories</option>
            ${state.categories.map((category) => `<option value="${category.id}" ${params.get("category") === category.id ? "selected" : ""}>${escapeHtml(category.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="tag">Tag</label>
          <select id="tag" name="tag">
            <option value="">All tags</option>
            ${state.tags.map((tag) => `<option value="${tag.name}" ${params.get("tag") === tag.name ? "selected" : ""}>${escapeHtml(tag.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="sort">Sort</label>
          <select id="sort" name="sort">
            <option value="newest" ${sort === "newest" ? "selected" : ""}>Newest</option>
            <option value="popular" ${sort === "popular" ? "selected" : ""}>Most Popular</option>
            <option value="views" ${sort === "views" ? "selected" : ""}>Most Viewed</option>
          </select>
        </div>
        <div class="actions">
          <button class="button primary" type="submit">${icon("search")} Search</button>
          <a class="button ghost" href="#/${searchMode ? "search" : "articles"}">Reset</a>
        </div>
      </form>
      <p class="muted">${filtered.length} matching article${filtered.length === 1 ? "" : "s"}</p>
      <div class="grid cols-3">${visible.length ? visible.map(articleCard).join("") : `<div class="card card-body span-4"><h3>No matches yet</h3><p class="muted">Try a broader search or another category.</p></div>`}</div>
      <div class="actions">
        ${currentPage > 1 ? `<a class="button" href="${pageLink(currentPage - 1)}">Previous</a>` : ""}
        <span class="pill">Page ${currentPage} of ${totalPages}</span>
        ${currentPage < totalPages ? `<a class="button" href="${pageLink(currentPage + 1)}">Next</a>` : ""}
      </div>
    </section>
    ${newsletterSection(searchMode ? "search" : "articles")}
  `;

  document.querySelector("[data-filter-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = new URLSearchParams();
    ["q", "category", "tag", "sort"].forEach((key) => {
      const value = data.get(key);
      if (value) next.set(key, value);
    });
    if (data.get("q")) {
      state.searches = state.searches || [];
      state.searches.unshift({ q: data.get("q"), at: new Date().toISOString() });
      state.searches = state.searches.slice(0, 30);
      writeState(state);
    }
    apiRequest(`/articles?${next.toString()}`).catch(() => {});
    location.hash = `#/${searchMode ? "search" : "articles"}${next.toString() ? `?${next}` : ""}`;
  });
  bindNewsletterForms();
}

function pageLink(page) {
  const base = location.hash.split("?")[0];
  const params = readParams();
  params.set("page", page);
  return `${base}?${params.toString()}`;
}

async function renderArticle(slug) {
  let article = state.articles.find((item) => item.slug === slug && item.status === "published");
  if (!article) return renderNotFound();

  try {
    article = await apiRequest(`/articles/${encodeURIComponent(slug)}`);
    state.articles = state.articles.map((item) => (item.id === article.id ? article : item));
    writeState(state);
  } catch (error) {
    article.views += 1;
    writeState(state);
  }

  updateSeo(`${article.seoTitle || article.title} | IT Career Boost`, article.seoDescription || article.summary);
  const related = getPublishedArticles().filter((item) => item.category === article.category && item.id !== article.id).slice(0, 3);

  app.innerHTML = `
    <section class="section">
      <div class="article-layout">
        <article>
          <p class="eyebrow">${escapeHtml(getCategoryName(article.category))}</p>
          <h1>${escapeHtml(article.title)}</h1>
          <p class="lead">${escapeHtml(article.summary)}</p>
          <div class="meta">
            <span>${escapeHtml(article.author)}</span>
            <span>${formatDate(article.publishedAt)}</span>
            <span>${articleReadingTime(article)}</span>
            <span>${article.views.toLocaleString()} views</span>
          </div>
          <div class="actions">
            <button class="button" type="button" data-share>${icon("share")} Share Article</button>
            <a class="button ghost" href="#/articles">Back to articles</a>
          </div>
          <img class="card-media" src="${article.image}" alt="" style="margin: 28px 0; border-radius: var(--radius);">
          <div class="article-content">${article.content}</div>
        </article>
        <aside class="sidebar">
          ${renderReaderControls(article)}
          <div class="card card-body">
            <h3>Tags</h3>
            <div class="pill-list" style="margin-top: 12px;">${article.tags.map((tag) => `<a class="pill" href="#/search?tag=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`).join("")}</div>
          </div>
          <div class="card card-body" style="margin-top: 16px;">
            <h3>Related articles</h3>
            ${related.length ? related.map((item) => `<p><a href="#/article/${item.slug}">${escapeHtml(item.title)}</a></p>`).join("") : `<p class="muted">More articles in this category are coming soon.</p>`}
          </div>
        </aside>
      </div>
    </section>
    ${newsletterSection(`article-${article.slug}`)}
  `;

  document.querySelector("[data-share]").addEventListener("click", async () => {
    const url = location.href;
    if (navigator.share) {
      await navigator.share({ title: article.title, text: article.summary, url });
    } else {
      await navigator.clipboard.writeText(url);
      showToast("Article link copied.");
    }
  });
  bindReaderControls(article);
  bindNewsletterForms();
}

function requireAdmin() {
  if (!isAdmin()) {
    renderLogin();
    return false;
  }
  return true;
}

function renderLogin() {
  updateSeo("Admin Login | IT Career Boost", "Secure admin login for IT Career Boost.");
  app.innerHTML = `
    <section class="login-shell">
      <div class="card card-body">
        <p class="eyebrow">Admin</p>
        <h1>Content control center.</h1>
        <p class="muted">Authorized access only.</p>
        <form class="grid" data-login-form>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" name="password" type="password" autocomplete="current-password" required>
          </div>
          <button class="button primary" type="submit">Log in</button>
          <button class="button ghost" type="button" data-forgot>Forgot Password</button>
        </form>
      </div>
    </section>
  `;

  document.querySelector("[data-login-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      const session = await apiRequest("/auth/login", {
        method: "POST",
        body: { email: data.get("email"), password: data.get("password") }
      });
      sessionStorage.setItem(TOKEN_KEY, session.token);
      sessionStorage.setItem(SESSION_KEY, "true");
      await loadAdminState();
      showToast("Welcome back.");
      location.hash = `${ADMIN_HASH}/dashboard`;
    } catch (error) {
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      showToast(error.message || "Invalid admin credentials.");
    }
  });
  document.querySelector("[data-forgot]").addEventListener("click", () => showToast("Password reset flow is ready to connect to email service."));
}

async function renderDashboard() {
  if (!requireAdmin()) return;
  try {
    await loadAdminState();
  } catch (error) {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    showToast("Please log in again.");
    return renderLogin();
  }
  updateSeo("Admin Dashboard | IT Career Boost", "Admin analytics dashboard.");
  let dashboard = null;
  let newsletterSubscriptions = [];
  try {
    [dashboard, newsletterSubscriptions] = await Promise.all([
      apiRequest("/admin/dashboard", { auth: true }),
      apiRequest("/admin/newsletter/subscriptions", { auth: true })
    ]);
  } catch (error) {
    newsletterSubscriptions = [];
  }
  const totalViews = state.articles.reduce((sum, article) => sum + article.views, 0);
  const published = state.articles.filter((article) => article.status === "published");
  const top = [...state.articles].sort((a, b) => b.views - a.views).slice(0, 5);
  const recent = [...state.articles].sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)).slice(0, 5);
  const categoryRows = state.categories.map((category) => {
    const articles = state.articles.filter((article) => article.category === category.id);
    return { name: category.name, count: articles.length, views: articles.reduce((sum, article) => sum + article.views, 0) };
  });

  app.innerHTML = `
    <section class="section">
      ${adminHeader("Dashboard")}
      <div class="stat-grid">
        <div class="card stat"><span class="muted">Total Articles</span><strong>${state.articles.length}</strong></div>
        <div class="card stat"><span class="muted">Published</span><strong>${published.length}</strong></div>
        <div class="card stat"><span class="muted">Total Views</span><strong>${totalViews.toLocaleString()}</strong></div>
        <div class="card stat"><span class="muted">Searches</span><strong>${(state.searches || []).length}</strong></div>
        <div class="card stat"><span class="muted">Subscribers</span><strong>${(dashboard?.newsletterSubscribers ?? newsletterSubscriptions.length).toLocaleString()}</strong></div>
      </div>
      <div class="grid cols-2" style="margin-top: 24px;">
        <div class="card card-body">
          <h3>Most viewed articles</h3>
          ${articleTable(top, false)}
        </div>
        <div class="card card-body">
          <h3>Recently published</h3>
          ${articleTable(recent, false)}
        </div>
      </div>
      <div class="grid cols-2" style="margin-top: 24px;">
        <div class="card card-body">
          <h3>Category performance</h3>
          <div class="table-wrap">
            <table><thead><tr><th>Category</th><th>Articles</th><th>Views</th></tr></thead><tbody>
              ${categoryRows.map((row) => `<tr><td>${escapeHtml(row.name)}</td><td>${row.count}</td><td>${row.views.toLocaleString()}</td></tr>`).join("")}
            </tbody></table>
          </div>
        </div>
        <div class="card card-body">
          <h3>Search trends</h3>
          ${(state.searches || []).length ? state.searches.slice(0, 8).map((search) => `<p><strong>${escapeHtml(search.q)}</strong><br><span class="muted">${new Date(search.at).toLocaleString()}</span></p>`).join("") : `<p class="muted">Search terms will appear here as readers use the site.</p>`}
        </div>
        <div class="card card-body">
          <h3>Newsletter subscribers</h3>
          ${newsletterSubscriptions.length
            ? newsletterSubscriptions.slice(0, 8).map((subscription) => `<p><strong>${escapeHtml(subscription.email)}</strong><br><span class="muted">${escapeHtml(subscription.source)} · ${new Date(subscription.subscribedAt).toLocaleString()}</span></p>`).join("")
            : `<p class="muted">Email signups will appear here after visitors subscribe.</p>`}
        </div>
      </div>
    </section>
  `;
  bindAdminActions();
}

function adminHeader(title) {
  return `
    <div class="section-head">
      <div>
        <p class="eyebrow">Admin</p>
        <h1>${title}</h1>
      </div>
      <div class="actions">
        <a class="button primary" href="${ADMIN_HASH}/editor">${icon("plus")} Create New Article</a>
        <a class="button" href="${ADMIN_HASH}/articles">Manage Articles</a>
        <a class="button" href="${ADMIN_HASH}/taxonomy">Categories & Tags</a>
        <button class="button ghost" type="button" data-logout>Log out</button>
      </div>
    </div>
  `;
}

function articleTable(articles, editable = true) {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Title</th><th>Status</th><th>Views</th>${editable ? "<th>Actions</th>" : ""}</tr></thead>
        <tbody>
          ${articles
            .map(
              (article) => `
            <tr>
              <td><strong>${escapeHtml(article.title)}</strong><br><span class="muted">${escapeHtml(getCategoryName(article.category))} · ${formatDate(article.publishedAt)}</span></td>
              <td><span class="status ${article.status}">${escapeHtml(article.status)}</span></td>
              <td>${article.views.toLocaleString()}</td>
              ${editable ? `<td><a class="button" href="${ADMIN_HASH}/editor/${article.id}">${icon("edit")} Edit</a></td>` : ""}
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function bindAdminActions() {
  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      showToast("Logged out.");
      location.hash = ADMIN_HASH;
    });
  });
}

async function renderAdminArticles() {
  if (!requireAdmin()) return;
  try {
    await loadAdminState();
  } catch (error) {
    showToast("Please log in again.");
    return renderLogin();
  }
  updateSeo("Manage Articles | IT Career Boost", "Manage CMS articles.");
  app.innerHTML = `
    <section class="section">
      ${adminHeader("Manage articles")}
      <div class="card card-body">
        ${articleTable(state.articles)}
      </div>
    </section>
  `;
  bindAdminActions();
}

async function renderEditor(id) {
  if (!requireAdmin()) return;
  try {
    await loadAdminState();
  } catch (error) {
    showToast("Please log in again.");
    return renderLogin();
  }
  const article = id ? state.articles.find((item) => item.id === id) : null;
  updateSeo(`${article ? "Edit" : "Create"} Article | IT Career Boost`, "Article editor.");
  const draft = article || {
    title: "",
    slug: "",
    summary: "",
    content: "",
    category: state.categories[0]?.id || "",
    tags: [],
    image: imageFor("photo-1497366754035-f200968a6e72"),
    author: "Editorial Team",
    status: "draft",
    publishedAt: new Date().toISOString().slice(0, 10),
    scheduledAt: "",
    seoTitle: "",
    seoDescription: "",
    views: 0,
    featured: false,
    editorPick: false
  };

  app.innerHTML = `
    <section class="section">
      ${adminHeader(article ? "Edit article" : "Create article")}
      <form class="card card-body form-grid" data-editor-form>
        <div class="field span-2"><label for="title">Title</label><input id="title" name="title" value="${escapeHtml(draft.title)}" required></div>
        <div class="field span-2"><label for="slug">Slug</label><input id="slug" name="slug" value="${escapeHtml(draft.slug)}" required></div>
        <div class="field span-4"><label for="summary">Summary</label><textarea id="summary" name="summary" required>${escapeHtml(draft.summary)}</textarea></div>
        <div class="field"><label for="author">Author</label><input id="author" name="author" value="${escapeHtml(draft.author)}" required></div>
        <div class="field"><label for="category">Category</label><select id="category" name="category">${state.categories.map((category) => `<option value="${category.id}" ${draft.category === category.id ? "selected" : ""}>${escapeHtml(category.name)}</option>`).join("")}</select></div>
        <div class="field"><label for="status">Publish Status</label><select id="status" name="status">${["draft", "published", "scheduled", "archived"].map((status) => `<option value="${status}" ${draft.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></div>
        <div class="field"><label for="publishedAt">Publish Date</label><input id="publishedAt" name="publishedAt" type="date" value="${escapeHtml(draft.publishedAt)}"></div>
        <div class="field span-2"><label for="tags">Tags</label><input id="tags" name="tags" value="${escapeHtml(draft.tags.join(", "))}" placeholder="Career Tips, Promotion"></div>
        <div class="field span-2"><label for="image">Cover Image URL</label><input id="image" name="image" value="${escapeHtml(draft.image)}"></div>
        <div class="field span-2"><label for="seoTitle">SEO Title</label><input id="seoTitle" name="seoTitle" value="${escapeHtml(draft.seoTitle)}"></div>
        <div class="field span-2"><label for="seoDescription">SEO Description</label><input id="seoDescription" name="seoDescription" value="${escapeHtml(draft.seoDescription)}"></div>
        <div class="field"><label><input name="featured" type="checkbox" ${draft.featured ? "checked" : ""}> Featured</label></div>
        <div class="field"><label><input name="editorPick" type="checkbox" ${draft.editorPick ? "checked" : ""}> Editor's Pick</label></div>
        <div class="field span-4"><label for="content">Full Article Content</label><textarea id="content" name="content" required>${escapeHtml(draft.content)}</textarea></div>
        <div class="actions span-4">
          <button class="button primary" type="submit">Save Article</button>
          ${article ? `<button class="button danger" type="button" data-delete="${article.id}">Soft Delete</button>` : ""}
          <a class="button ghost" href="${ADMIN_HASH}/articles">Cancel</a>
        </div>
      </form>
    </section>
  `;

  bindAdminActions();
  const titleInput = document.querySelector("#title");
  const slugInput = document.querySelector("#slug");
  titleInput.addEventListener("input", () => {
    if (!article || !slugInput.value.trim()) slugInput.value = slugify(titleInput.value);
  });
  document.querySelector("[data-editor-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const saved = {
      ...(article || { id: crypto.randomUUID(), views: 0 }),
      title: data.get("title").trim(),
      slug: slugify(data.get("slug")),
      summary: data.get("summary").trim(),
      content: data.get("content").trim(),
      category: data.get("category"),
      tags: data.get("tags").split(",").map((tag) => tag.trim()).filter(Boolean),
      image: data.get("image").trim(),
      author: data.get("author").trim(),
      status: data.get("status"),
      publishedAt: data.get("publishedAt") || null,
      scheduledAt: data.get("status") === "scheduled" ? data.get("publishedAt") || null : null,
      seoTitle: data.get("seoTitle").trim(),
      seoDescription: data.get("seoDescription").trim(),
      featured: data.get("featured") === "on",
      editorPick: data.get("editorPick") === "on"
    };
    try {
      const savedArticle = await apiRequest(article ? `/admin/articles/${article.id}` : "/admin/articles", {
        method: article ? "PUT" : "POST",
        auth: true,
        body: saved
      });
      if (article) {
        state.articles = state.articles.map((item) => (item.id === article.id ? savedArticle : item));
      } else {
        state.articles.unshift(savedArticle);
      }
      await loadAdminState();
      showToast("Article saved.");
      location.hash = `${ADMIN_HASH}/articles`;
    } catch (error) {
      showToast(error.message || "Article could not be saved.");
    }
  });

  document.querySelector("[data-delete]")?.addEventListener("click", async (event) => {
    const targetId = event.currentTarget.dataset.delete;
    try {
      await apiRequest(`/admin/articles/${targetId}`, { method: "DELETE", auth: true });
      await loadAdminState();
      showToast("Article soft deleted.");
      location.hash = `${ADMIN_HASH}/articles`;
    } catch (error) {
      showToast(error.message || "Article could not be deleted.");
    }
  });
}

async function renderTaxonomy() {
  if (!requireAdmin()) return;
  try {
    await loadAdminState();
  } catch (error) {
    showToast("Please log in again.");
    return renderLogin();
  }
  updateSeo("Categories and Tags | IT Career Boost", "Manage content taxonomy.");
  app.innerHTML = `
    <section class="section">
      ${adminHeader("Categories and tags")}
      <div class="grid cols-2">
        <div class="card card-body">
          <h3>Categories</h3>
          <form class="admin-toolbar" data-category-form>
            <div class="field span-2"><label for="categoryName">Name</label><input id="categoryName" name="name" required></div>
            <div class="field span-2"><label for="categoryDescription">Description</label><input id="categoryDescription" name="description" required></div>
            <button class="button primary span-4" type="submit">Create Category</button>
          </form>
          ${state.categories.map((category) => `<p><strong>${escapeHtml(category.name)}</strong><br><span class="muted">${escapeHtml(category.description)}</span></p>`).join("")}
        </div>
        <div class="card card-body">
          <h3>Tags</h3>
          <form class="admin-toolbar" data-tag-form>
            <div class="field span-2"><label for="tagName">Name</label><input id="tagName" name="name" required></div>
            <button class="button primary span-2" type="submit">Create Tag</button>
          </form>
          <div class="pill-list">${state.tags.map((tag) => `<span class="pill">${escapeHtml(tag.name)}</span>`).join("")}</div>
        </div>
      </div>
    </section>
  `;
  bindAdminActions();
  document.querySelector("[data-category-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      await apiRequest("/admin/categories", {
        method: "POST",
        auth: true,
        body: { id: slugify(data.get("name")), name: data.get("name").trim(), description: data.get("description").trim() }
      });
      await loadAdminState();
      showToast("Category created.");
      renderTaxonomy();
    } catch (error) {
      showToast(error.message || "Category could not be created.");
    }
  });
  document.querySelector("[data-tag-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name").trim();
    try {
      await apiRequest("/admin/tags", {
        method: "POST",
        auth: true,
        body: { id: slugify(name), name }
      });
      await loadAdminState();
      showToast("Tag created.");
      renderTaxonomy();
    } catch (error) {
      showToast(error.message || "Tag could not be created.");
    }
  });
}

function renderStaticPage(kind) {
  const content = {
    about: ["About", "IT Career Boost is a content platform for practical technology career growth, built for engineers, product managers, IT students, career changers, and technology leaders."],
    privacy: ["Privacy Policy", "This local demo stores article and admin session data in your browser only. A production deployment should connect authentication, analytics, and CMS storage to trusted services."],
    terms: ["Terms of Service", "Use the guidance as educational content. Production terms should be reviewed before public launch."]
  }[kind];
  updateSeo(`${content[0]} | IT Career Boost`, content[1]);
  app.innerHTML = `
    <section class="section"><p class="eyebrow">IT Career Boost</p><h1>${content[0]}</h1><p class="lead">${content[1]}</p><a class="button" href="#/">Back home</a></section>
    ${newsletterSection(kind)}
  `;
  bindNewsletterForms();
}

function renderNotFound() {
  updateSeo("Page Not Found | IT Career Boost", "Page not found.");
  app.innerHTML = `
    <section class="section"><p class="eyebrow">404</p><h1>That page is not available.</h1><p class="lead">The route may have moved or the article may not be published.</p><a class="button primary" href="#/">Go home</a></section>
    ${newsletterSection("not-found")}
  `;
  bindNewsletterForms();
}

async function route() {
  stopReader();
  setActiveNav();
  const path = (location.hash || "#/").replace(/^#\/?/, "");
  const cleanPath = path.split("?")[0];
  const parts = cleanPath.split("/").filter(Boolean);

  if (!parts.length) return renderHome();
  if (parts[0] === "articles") return renderArticleList(false);
  if (parts[0] === "search") return renderArticleList(true);
  if (parts[0] === "article" && parts[1]) return await renderArticle(parts[1]);
  if (parts[0] === ADMIN_PATH && !parts[1]) return isAdmin() ? await renderDashboard() : renderLogin();
  if (parts[0] === ADMIN_PATH && parts[1] === "dashboard") return await renderDashboard();
  if (parts[0] === ADMIN_PATH && parts[1] === "articles") return await renderAdminArticles();
  if (parts[0] === ADMIN_PATH && parts[1] === "editor") return await renderEditor(parts[2]);
  if (parts[0] === ADMIN_PATH && parts[1] === "taxonomy") return await renderTaxonomy();
  if (["about", "privacy", "terms"].includes(parts[0])) return renderStaticPage(parts[0]);
  return renderNotFound();
}

async function boot() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.dataset.theme = savedTheme;
  document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
  });
  document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const links = document.querySelector("[data-nav-links]");
    const isOpen = links.classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  });
  document.querySelector("[data-nav-links]").addEventListener("click", () => {
    document.querySelector("[data-nav-links]").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  });
  window.addEventListener("hashchange", () => route());
  await loadPublicState();
  route();
}

boot();
