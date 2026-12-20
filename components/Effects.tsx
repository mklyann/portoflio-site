"use client";

import { useEffect } from "react";

const words = ["le développement web", "la data", "le machine learning", "les réseaux", "la cybersécurité"];

export default function Effects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = (target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn));
    };

    requestAnimationFrame(() => document.body.classList.add("loaded"));

    const word = document.querySelector<HTMLElement>(".rotator-word")!;
    if (!reduced) {
      let w = 0;
      const timer = setInterval(() => {
        word.classList.add("out");
        setTimeout(() => {
          w = (w + 1) % words.length;
          word.textContent = words[w];
          word.classList.remove("out");
          word.classList.add("in");
          void word.offsetWidth;
          word.classList.remove("in");
        }, 600);
      }, 2600);
      cleanups.push(() => clearInterval(timer));
    }

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (reduced) { el.textContent = String(target); return; }
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min((now - start) / 1600, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const once = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("on");
        countUp(e.target.querySelector<HTMLElement>("[data-count]")!);
        once.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-chart]").forEach((el) => once.observe(el));
    cleanups.push(() => once.disconnect());

    const progress = document.querySelector<HTMLElement>(".progress")!;
    const nav = document.querySelector<HTMLElement>(".nav")!;
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".nav-links a")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href")!)!);
    let lastY = scrollY;

    const onScroll = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.setProperty("--p", String(max > 0 ? y / max : 0));
      nav.classList.toggle("hidden", y > lastY && y > 400);
      lastY = y;
      let current = -1;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
      links.forEach((a, i) => a.classList.toggle("active", i === current));
    };
    on(window, "scroll", onScroll, { passive: true });
    onScroll();

    if (finePointer && !reduced) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((b) => {
        on(b, "pointermove", (e) => {
          const { clientX, clientY } = e as PointerEvent;
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(clientX - r.left - r.width / 2) * 0.2}px, ${(clientY - r.top - r.height / 2) * 0.3}px)`;
        });
        on(b, "pointerleave", () => { b.style.transform = ""; });
      });
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
