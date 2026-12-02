const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

document.querySelectorAll("[data-split]").forEach((el) => {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((c, i) => {
    const s = document.createElement("span");
    s.className = "char";
    s.style.setProperty("--i", i + (el.classList.contains("italic") ? 4 : 0));
    s.textContent = c;
    el.appendChild(s);
  });
});

requestAnimationFrame(() => document.body.classList.add("loaded"));

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  el.style.setProperty("--d", `${Math.min(siblings.indexOf(el), 5) * 0.08}s`);
  io.observe(el);
});

const words = ["le développement web", "la data", "le machine learning", "les réseaux", "la cybersécurité"];
const word = document.querySelector(".rotator-word");
let w = 0;
if (!reduced) {
  setInterval(() => {
    word.classList.add("out");
    setTimeout(() => {
      w = (w + 1) % words.length;
      word.textContent = words[w];
      word.classList.remove("out");
      word.classList.add("in");
      word.offsetWidth;
      word.classList.remove("in");
    }, 600);
  }, 2600);
}

const countUp = (el) => {
  const target = +el.dataset.count;
  if (reduced) { el.textContent = target; return; }
  const start = performance.now();
  const tick = (now) => {
    const k = Math.min((now - start) / 1600, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const typeIn = (term) => {
  const out = term.querySelector(".typed");
  const text = out.dataset.text;
  if (reduced) { out.textContent = text; term.classList.add("done"); return; }
  let i = 0;
  const step = () => {
    out.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, 55 + Math.random() * 60);
    else setTimeout(() => term.classList.add("done"), 450);
  };
  setTimeout(step, 400);
};

const once = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el.matches("[data-chart]")) {
      el.classList.add("on");
      countUp(el.querySelector("[data-count]"));
    } else {
      typeIn(el);
    }
    once.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-chart], [data-terminal]").forEach((el) => once.observe(el));

const progress = document.querySelector(".progress");
const nav = document.querySelector(".nav");
const timeline = document.querySelector(".timeline");
const steps = [...timeline.children];
const links = [...document.querySelectorAll(".nav-links a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
let lastY = scrollY;

const onScroll = () => {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty("--p", max > 0 ? y / max : 0);

  nav.classList.toggle("hidden", y > lastY && y > 400);
  lastY = y;

  const r = timeline.getBoundingClientRect();
  const t = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
  timeline.style.setProperty("--t", t);
  steps.forEach((li) => li.classList.toggle("lit", li.getBoundingClientRect().top < innerHeight * 0.6));

  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === current));
};

addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (finePointer && !reduced) {
  const glow = document.querySelector(".glow");
  addEventListener("pointermove", (e) => {
    document.body.classList.add("pointer");
    glow.style.setProperty("--x", `${e.clientX}px`);
    glow.style.setProperty("--y", `${e.clientY}px`);
  });
  document.addEventListener("pointerleave", () => document.body.classList.remove("pointer"));

  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 5}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  document.querySelectorAll(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}

document.querySelectorAll(".copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Adresse copiée";
      btn.classList.add("done");
      setTimeout(() => { btn.textContent = "Copier l'adresse"; btn.classList.remove("done"); }, 2000);
    } catch {
      location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});

const canvas = document.querySelector(".field");
const ctx = canvas.getContext("2d");
const hero = document.querySelector(".hero");
const dotColor = () => getComputedStyle(document.documentElement).getPropertyValue("--dot").trim();

const drawField = () => {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const { width, height } = hero.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const gap = width < 640 ? 26 : 32;
  const color = dotColor();
  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      const wave = Math.sin(x * 0.012) * Math.cos(y * 0.014);
      ctx.fillStyle = `rgba(${color}, ${0.18 + (wave + 1) * 0.12})`;
      ctx.beginPath();
      ctx.arc(x, y + wave * 7, 1 + (wave + 1) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};

drawField();
addEventListener("resize", drawField);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", drawField);
