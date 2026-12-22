"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download } from "@/components/Icons";
import { site } from "@/lib/content";

// Botão do currículo: abre as opções de idioma do PDF.
export default function ResumeMenu({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div className="resume" ref={box}>
      <button ref={button} type="button" className="btn btn-ghost" aria-expanded={open} aria-controls="resume-options" onClick={() => setOpen((o) => !o)}>
        {label}
        <span className={`resume-chevron${open ? " up" : ""}`}><ChevronDown /></span>
      </button>
      <div id="resume-options" className="resume-options" hidden={!open}>
        {site.resumes.map((r) => (
          <a key={r.file} href={r.file} hrefLang={r.lang} lang={r.lang} download onClick={() => setOpen(false)}>
            {r.label}
            <Download />
          </a>
        ))}
      </div>
    </div>
  );
}
