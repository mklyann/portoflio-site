const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

document.querySelectorAll("[data-split]").forEach((el) => {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((c, i) => {
    const s = document.createElement("span");
    s.className = "char";
    s.style.setProperty("--i", i);
    s.textContent = c;
    el.appendChild(s);
  });
});

requestAnimationFrame(() => document.body.classList.add("loaded"));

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

const once = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add("on");
    countUp(el.querySelector("[data-count]"));
    once.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-chart]").forEach((el) => once.observe(el));

const progress = document.querySelector(".progress");
const nav = document.querySelector(".nav");
const links = [...document.querySelectorAll(".nav-links a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
let lastY = scrollY;

const onScroll = () => {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty("--p", max > 0 ? y / max : 0);

  nav.classList.toggle("hidden", y > lastY && y > 400);
  lastY = y;

  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === current));
};

addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (finePointer && !reduced) {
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
