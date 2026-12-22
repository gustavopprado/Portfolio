import Link from "next/link";
import HtmlLang from "@/components/HtmlLang";
import { Arrow, Download, FileText, Github, Globe, Linkedin, Mail } from "@/components/Icons";
import ResumeMenu from "@/components/ResumeMenu";
import Terminal from "@/components/Terminal";
import { type Content, site } from "@/lib/content";

type T = { t: Content };

function Header({ t }: T) {
  return (
    <header className="wrap header">
      <a href="#topo" className="brand">
        <span className="orb" aria-hidden="true" />
        {site.name}
      </a>
      <nav className="nav" aria-label={t.nav.label}>
        <a href="#resolvo">{t.nav.whatIDo}</a>
        <a href="#projetos">{t.nav.projects}</a>
        <a href="#sobre">{t.nav.about}</a>
        <Link href={t.switchTo.href} hrefLang={t.switchTo.hrefLang} lang={t.switchTo.hrefLang} aria-label={t.switchTo.aria} scroll={false} className="lang">
          <Globe />
          <span className="lang-full">{t.switchTo.label}</span>
          <span className="lang-short">{t.switchTo.short}</span>
        </Link>
        <a href="#contato" className="btn btn-grad">{t.nav.contact}</a>
      </nav>
    </header>
  );
}

function BeforeAfter({ t }: T) {
  const bars = [
    { h: "40%", c: "var(--purple)" },
    { h: "70%", c: "var(--pink)" },
    { h: "52%", c: "var(--purple)" },
    { h: "88%", c: "var(--orange)" },
    { h: "62%", c: "var(--pink)" },
  ];
  return (
    <div className="ba" role="img" aria-label={t.hero.beforeAfterLabel}>
      <div className="ba-sheet" aria-hidden="true">
        {t.spreadsheetCells.map((cell, i) => (
          <span key={i} className={cell.startsWith("#") ? "err" : undefined}>{cell}</span>
        ))}
      </div>
      <div className="ba-app" aria-hidden="true">
        <div className="ba-top">
          <span style={{ width: 120, height: 12, borderRadius: 6, background: "var(--text)" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--green)" }} />
        </div>
        <div className="ba-kpis"><div /><div /><div /></div>
        <div className="ba-chart">
          {bars.map((b, i) => <span key={i} style={{ height: b.h, background: b.c }} />)}
        </div>
      </div>
      <div className="ba-knob" aria-hidden="true"><span>⇆</span></div>
      <span className="ba-label" style={{ left: 16, background: "var(--grad)", color: "var(--ink)" }}>{t.hero.after}</span>
      <span className="ba-label" style={{ right: 16, background: "#2a2436", color: "var(--text-2)" }}>{t.hero.before}</span>
    </div>
  );
}

function Hero({ t }: T) {
  return (
    <div className="hero-bg">
      <Header t={t} />
      <section id="topo" className="wrap hero">
        <div className="hero-text">
          <span className="eyebrow status"><span className="dot" />{t.role} · {t.city}</span>
          <h1 className="h1">Gustavo <span className="gtext">do Prado</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="row">
            <a href="#projetos" className="btn btn-grad">{t.hero.seeProjects}</a>
            <ResumeMenu label={t.hero.resume} />
          </div>
        </div>
        <BeforeAfter t={t} />
      </section>
    </div>
  );
}

function Marquee({ t }: T) {
  const items = [...t.tech, ...t.tech];
  return (
    <div className="marquee" aria-label={`${t.techLabel}: ${t.tech.join(", ")}`}>
      <div className="marquee-track" aria-hidden="true">
        {items.map((item, i) => (
          <span key={i} style={{ display: "contents" }}><span>{item}</span><span>✦</span></span>
        ))}
      </div>
    </div>
  );
}

function Capabilities({ t }: T) {
  return (
    <section id="resolvo" className="wrap section">
      <div className="section-head">
        <div>
          <span className="eyebrow">{t.what.eyebrow}</span>
          <h2 className="h2">{t.what.title}</h2>
        </div>
        <p className="lead" style={{ maxWidth: 400 }}>
          {t.what.lead}
        </p>
      </div>
      <div className="caps">
        {t.capabilities.map((c) => (
          <div key={c.title} className="card cap">
            <span className="icon-tile" style={{ width: 52, height: 52, borderRadius: 14, background: c.color, fontSize: 22 }}>{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedArt({ t }: T) {
  return (
    <svg viewBox="0 0 360 300" style={{ width: "100%", maxWidth: 420 }} role="img" aria-label={t.work.artLabel}>
      <g stroke="#12051F" strokeWidth="2.5" strokeDasharray="6 7" fill="none" className="dash">
        <path d="M180 150 C120 110 80 90 40 70" /><path d="M180 150 C130 190 90 220 50 250" />
        <path d="M180 150 C250 100 290 80 320 60" /><path d="M180 150 C250 200 290 230 322 250" />
      </g>
      <g fill="#12051F"><circle cx="40" cy="70" r="12" /><circle cx="50" cy="250" r="12" /><circle cx="320" cy="60" r="12" /><circle cx="322" cy="250" r="12" /></g>
      <g fill="#FBEFFF"><circle cx="40" cy="70" r="4" /><circle cx="50" cy="250" r="4" /><circle cx="320" cy="60" r="4" /><circle cx="322" cy="250" r="4" /></g>
      <g className="bob">
        <rect x="130" y="40" width="100" height="200" rx="18" fill="#12051F" />
        <rect x="140" y="58" width="80" height="12" rx="6" fill="#FF4FA3" />
        <rect x="140" y="80" width="80" height="44" rx="8" fill="#2A0D3D" />
        <rect x="148" y="90" width="44" height="6" rx="3" fill="#FBEFFF" /><rect x="148" y="104" width="60" height="6" rx="3" fill="#8F6FAE" />
        <rect x="140" y="132" width="38" height="38" rx="8" fill="#B14DFF" /><rect x="182" y="132" width="38" height="38" rx="8" fill="#FF6B6B" />
        <rect x="140" y="178" width="80" height="10" rx="5" fill="#8F6FAE" /><rect x="140" y="196" width="56" height="10" rx="5" fill="#8F6FAE" />
      </g>
    </svg>
  );
}

function Projects({ t }: T) {
  const { featured } = t;
  return (
    <section id="projetos" className="projects">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{t.work.eyebrow}</span>
            <h2 className="h2">{t.work.title}</h2>
            <p className="lead">{t.work.lead}</p>
          </div>
        </div>

        <article className="featured">
          <div className="featured-text">
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: ".06em" }}>{featured.tag}</span>
            <h3>{featured.title}</h3>
            <p>{featured.text}</p>
            <div className="row">
              {featured.stats.map((s) => (
                <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>
              ))}
            </div>
            <span style={{ fontSize: 14, fontWeight: 700 }}>{featured.stack}</span>
          </div>
          <div className="featured-art"><FeaturedArt t={t} /></div>
        </article>

        <div className="proj-grid">
          {t.projects.map((p) => (
            <article key={p.title} className="card proj">
              <div className="proj-head">
                <span className="icon-tile" style={{ width: 56, height: 56, borderRadius: 16, background: p.color, fontSize: 24 }}>{p.icon}</span>
                <div><span className="proj-tag">{p.tag}</span><h3>{p.title}</h3></div>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-2)" }}>{p.text}</p>
              <div className="proj-foot">
                <span style={{ fontWeight: 600, fontSize: 15, color: "var(--pink-soft)" }}>{t.work.result}: {p.result}</span>
                <span style={{ fontSize: 13, color: "var(--faint)" }}>{p.stack}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="row" style={{ alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 15, color: "var(--muted)", marginRight: 6 }}>{t.work.others}</span>
          {t.otherProjects.map((o) => <span key={o} className="chip">{o}</span>)}
        </div>
      </div>
    </section>
  );
}

function Process({ t }: T) {
  return (
    <section className="wrap section">
      <div className="section-head">
        <div>
          <span className="eyebrow">{t.process.eyebrow}</span>
          <h2 className="h2">{t.process.title}</h2>
        </div>
      </div>
      <div className="process">
        <Terminal steps={t.steps} text={t.terminal} />
        <div className="steps">
          {t.steps.map((s) => (
            <div key={s.n} className="step">
              <span className="step-n gtext">{s.n}</span>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About({ t }: T) {
  const { about } = t;
  return (
    <section id="sobre" className="wrap about">
      <div>
        <span className="eyebrow">{about.eyebrow}</span>
        <h2 className="h2">{about.title}</h2>
        <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-2)" }}>{about.text}</p>
        <div className="timeline">
          {about.timeline.map((item) => (
            <div key={item.year} className="tl"><small>{item.year}</small><div>{item.text}</div></div>
          ))}
        </div>
      </div>
      <div>
        <div className="panel">
          <small>{about.educationLabel}</small>
          {about.education.map((e) => (
            <div key={e.title}>
              <div style={{ fontWeight: 600, fontSize: 18 }}>{e.title}</div>
              <div style={{ fontSize: 15, color: "var(--muted)" }}>{e.place}</div>
            </div>
          ))}
        </div>
        <div className="panel" style={{ gap: 14 }}>
          <small>{about.skillsLabel}</small>
          <div className="row" style={{ gap: 8 }}>
            {about.skills.map((k) => <span key={k} className="skill">{k}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({ t }: T) {
  const links = [
    { icon: <Mail />, label: t.contact.email, value: site.email, href: `mailto:${site.email}` },
    { icon: <Github />, label: "GitHub", value: site.github.user, href: site.github.url },
    { icon: <Linkedin />, label: "LinkedIn", value: site.linkedin.user, href: site.linkedin.url },
  ];
  return (
    <section id="contato" className="wrap" style={{ paddingBottom: 88 }}>
      <div className="contact">
        <div className="contact-text">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2>{t.contact.title} <span className="gtext">{t.contact.titleHighlight}</span></h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--text-2)", maxWidth: 460 }}>
            {t.contact.text}
          </p>
          <span className="status" style={{ fontSize: 15, color: "var(--muted)" }}><span className="dot" style={{ width: 9, height: 9 }} />{t.city}</span>
        </div>
        <nav className="links" aria-label={t.contact.label}>
          {links.map((l) => (
            <a
              key={l.label}
              className="lrow"
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="lrow-icon">{l.icon}</span>
              <span className="lrow-text"><small>{l.label}</small><strong>{l.value}</strong></span>
              <span className="lrow-go"><Arrow /></span>
            </a>
          ))}
          <div className="lrow lrow-resume">
            <span className="lrow-icon"><FileText /></span>
            <span className="lrow-text"><small>{t.contact.resume}</small></span>
            <span className="lrow-files">
              {site.resumes.map((r) => (
                <a key={r.file} href={r.file} hrefLang={r.lang} lang={r.lang} download>{r.label}<Download size={16} /></a>
              ))}
            </span>
          </div>
        </nav>
      </div>
    </section>
  );
}

export default function HomePage({ t, lang }: T & { lang: string }) {
  return (
    <main lang={lang}>
      <HtmlLang lang={lang} />
      <Hero t={t} />
      <Marquee t={t} />
      <Capabilities t={t} />
      <Projects t={t} />
      <Process t={t} />
      <About t={t} />
      <Contact t={t} />
      <footer className="footer">{site.name} · {t.city} · {new Date().getFullYear()}</footer>
    </main>
  );
}
