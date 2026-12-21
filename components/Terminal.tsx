"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";

// O terminal só começa a "digitar" quando aparece na tela, e recomeça a cada 9 s enquanto visível.
const LINES = steps.length + 2; // comando + etapas + "Aplicação no ar."

export default function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setShown(LINES);
      return;
    }
    let timers: number[] = [];
    let loop: number | undefined;
    const clear = () => { timers.forEach(clearTimeout); timers = []; if (loop) clearInterval(loop); };
    const play = () => {
      setShown(0);
      for (let i = 1; i <= LINES; i++) timers.push(window.setTimeout(() => setShown(i), i * 800));
    };
    const io = new IntersectionObserver(([entry]) => {
      clear();
      if (entry.isIntersecting) {
        play();
        loop = window.setInterval(() => { timers.forEach(clearTimeout); timers = []; play(); }, 9000);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    const onChange = () => { if (reduce.matches) { clear(); setShown(LINES); } };
    reduce.addEventListener("change", onChange);
    return () => { clear(); io.disconnect(); reduce.removeEventListener("change", onChange); };
  }, []);

  const on = (i: number) => `term-line${shown >= i ? " on" : ""}`;

  return (
    <div className="terminal" ref={ref} aria-label="Animação de terminal com as quatro etapas do trabalho" role="img">
      <div className="term-bar">
        <i /><i /><i />
        <span style={{ marginLeft: 12, fontSize: 13, color: "var(--faint)" }}>~/novo-projeto</span>
      </div>
      <div className="term-body">
        <div className={on(1)} style={{ color: "var(--text-2)" }}>
          <span style={{ color: "var(--pink-soft)" }}>$</span> transformar planilha.xlsx
        </div>
        {steps.map((s, i) => (
          <div key={s.n} className={on(i + 2)}>
            → {s.n} {s.log} <span style={{ color: "var(--green)" }}>✓</span>
          </div>
        ))}
        <div className={`${on(LINES)} term-done`}>Aplicação no ar.</div>
        <div><span style={{ color: "var(--pink-soft)" }}>$</span> <span className="caret" /></div>
      </div>
    </div>
  );
}
