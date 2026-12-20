"use client";

import { useEffect, useRef, useState } from "react";

type Section = "about" | "research" | "beyond";
type ResearchItem = { title: string; status: string; summary: string; authors?: string[]; link?: string; linkLabel?: string; image?: string; corresponding?: boolean; award?: boolean; imageWidth?: number; imageHeight?: number; imageAlt?: string };

const journalImageSizes = "(max-width: 700px) calc((100vw - 91px) / 2), (max-width: 1050px) calc((100vw - 372px) / 3), (max-width: 1370px) calc((100vw - 456px) / 3), 290px";

const navigation: { id: Section; label: string }[] = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "beyond", label: "Beyond" },
];

const selected: ResearchItem[] = [
  {
    title: "Many Citations, Shared Evidence: Undisclosed Citation Dependence in Search-Augmented LLM Answers and What Disclosure Changes",
    status: "ACM CHI 2027 accepted",
    authors: [
      "Yuxuan Du",
      "Phongsakon Konrad",
      "Shuai Ma",
      "Qiao Jin",
      "Xinru Wang",
      "Zhuoran Lu"
    ],
    image: "/research/chi-art.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: "Five citations trace back to a single report.",
    summary: "Multiple citations in an AI answer may trace back to the same underlying evidence. We audit these dependencies and study how making them visible affects users’ judgment updating."
  },
  {
    title: "Fact-check Your Information (FYI): A Design Probe to Understand How People Actually Fact-check Data-Driven Articles",
    status: "IEEE TVCG, in press · IEEE VIS 2026",
    authors: [
      "Nguyen-Truong Thinh*",
      "Yuxuan Du*",
      "Phongsakon Mark Konrad",
      "Arpit Narechania"
    ],
    image: "/research/fyi-art.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: "AI-assisted and manual checks of a highlighted claim.",
    summary: "FYI is an interactive design probe for studying how readers combine different tools to verify claims in data-driven articles.",
    link: "https://fyi.datavisards-hkust.workers.dev/",
    linkLabel: "Project page"
  },
  {
    title: "SPACE: Disentangling Grounded LLM Verification via Matched Contrasts",
    status: "NAACL 2027 under review",
    link: "https://space-verification.yuxuan-du-sherry.chatgpt.site",
    linkLabel: "Project page",
    authors: [
      "Yuxuan Du",
      "Phongsakon Konrad",
      "Serkan Ayvaz"
    ],
    image: "/research/space-art.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: "An AI verifier corrects one answer and withholds others.",
    summary: "SPACE uses matched contrasts to disentangle how different components of grounded LLM verification contribute to observed performance differences."
  },
  {
    title: "What Personalized Agents Make Visible: A Diagnostic Framework for AI-Mediated Judgment",
    status: "UbiComp/ISWC 2026 Reality Mediation Workshop · UbiComp Companion",
    authors: [
      "Yuxuan Du",
      "Shuai Ma",
      "Zhuoran Lu"
    ],
    link: "https://personalized-agents.yuxuan-du-sherry.chatgpt.site",
    linkLabel: "Project page",
    image: "/research/ubicomp-new.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: "Two readers see overlapping sets of evidence about time, safety and people.",
    summary: "Even with the same decision brief, personalized agents may highlight different evidence. This work develops a framework for examining what becomes visible and how recommendations diverge."
  },
  {
    title: "Impact of Cognitive Biases on Environmental Compliance Risk Perceptions in International Construction Projects",
    image: "/research/frontiers-new.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: "A professional focuses on reassuring information and overlooks a warning about water pollution.",
    status: "Frontiers in Psychology, 2024",
    authors: [
      "Tengyuan Chang",
      "Yuxuan Du",
      "Xiaopeng Deng",
      "Xianru Wang"
    ],
    summary: "Drawing on a scenario-based survey of 270 construction professionals, we examine how cultural bias, confirmation bias, and short-term thinking shape judgments of environmental compliance risks.",
    link: "https://doi.org/10.3389/fpsyg.2024.1397306",
    linkLabel: "DOI",
    corresponding: true
  },
  {
    title: "The Cultivation of the Leadership of International Engineering Project Managers",
    authors: [
      "Xiaopeng Deng",
      "Yuxuan Du",
      "Nini Xia",
      "Yanliang Niu",
      "Miao Yu"
    ],
    corresponding: true,
    status: "China Professional Degree Case Center, 2024 · Teaching Case (in Chinese)",
    image: "/research/teaching-new.webp",
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: "Three colleagues review construction plans together on site.",
    link: "https://drive.google.com/drive/folders/1qQzTjC0nymPmonKeYefr7GLIWX25ZiIm?usp=sharing",
    linkLabel: "PDF",
    award: true,
    summary: "Following a project manager’s experiences in Africa, this case explores how leaders build trust, navigate cultural differences, and develop their leadership skills through real-world project challenges."
  }
];

const ongoing: ResearchItem[] = [
  {
    title: "Locale Widgets: Reader-Driven Localization of Web Visualizations",
    status: "In progress",
    summary: "Locale Widgets lets readers customize how published web charts display numbers, dates, units, and other locale-specific information while preserving the underlying data and meaning."
  }
];

function ResearchList({ items, variant = "selected" }: { items: ResearchItem[]; variant?: "selected" | "ongoing" }) {
  return (
    <div className="research-list">
      {items.map((item) => {
        const image = item.image;
        const figureImage = image && <span className="research-image-surface"><img src={image} width={item.imageWidth} height={item.imageHeight} alt={item.imageAlt} loading="lazy" decoding="async" /></span>;
        const statusTone = variant === "ongoing" ? "ongoing" : item.status.includes("under review") ? "review" : "published";
        return (
        <article className={`research-item${item.image ? " research-item-illustrated" : ""}`} key={item.title}>
          {image && <figure className="research-thumbnail">
            {figureImage}
          </figure>}
          <div className="research-details">
            <h4 className="research-title">{item.title}</h4>
            {item.authors && <p className="research-authors">{item.authors.map((author, index) => <span key={author}>{index > 0 && ", "}{author.startsWith("Yuxuan Du") ? <strong>{author}{item.corresponding && <sup aria-label="Corresponding author">#</sup>}</strong> : author}</span>)}</p>}
            <p className={`research-status research-status-${statusTone}`}>{item.status}{item.link && <> · <a className="text-link" href={item.link} target="_blank" rel="noreferrer">{item.linkLabel}</a></>}</p>
            {item.award && <p className="case-award">🏆 Outstanding Teaching Case Award</p>}
            <p className="research-summary">{item.summary}</p>
          </div>
        </article>
      ); })}
    </div>
  );
}

function ContactIcon({ type }: { type: "email" | "linkedin" | "cv" }) {
  return <svg className="contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === "email" && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>}
    {type === "linkedin" && <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7.5 10v7M7.5 7v.1M11 17v-7M11 13c0-4 6-4 6 0v4" /></>}
    {type === "cv" && <><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 12h6M9 16h6" /></>}
  </svg>;
}

function getHashSection(): Section | null {
  const hash = window.location.hash.slice(1);
  if (hash === "research" || hash === "publications" || hash === "experience") return "research";
  if (hash === "about" || hash === "cv") return "about";
  if (hash === "beyond") return "beyond";
  return null;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("about");
  const content = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const sections = navigation.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    let frame = 0;

    const updateActiveSection = () => {
      const headerBottom = document.querySelector(".site-topbar")?.getBoundingClientRect().bottom ?? 0;
      const marker = headerBottom + Math.min(100, window.innerHeight * .15);
      let current: Section = "about";
      for (const { id, element } of sections) {
        if (element.getBoundingClientRect().top <= marker) current = id;
      }
      const pageHeight = document.documentElement.scrollHeight;
      if (pageHeight > window.innerHeight && window.scrollY + window.innerHeight >= pageHeight - 2) {
        current = sections.at(-1)?.id ?? current;
      }
      setActiveSection(current);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveSection();
      });
    };

    const alignHash = (initial = false) => {
      const target = getHashSection();
      if (target && (initial || window.location.hash.slice(1) !== target)) {
        if (window.location.hash.slice(1) !== target) {
          window.history.replaceState(null, "", `#${target}`);
        }
        document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
      }
    };

    const handleHashChange = () => {
      alignHash();
      requestUpdate();
    };

    const handlePopState = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (getHashSection()) alignHash(true);
        else window.scrollTo({ top: 0, behavior: "instant" });
        updateActiveSection();
      });
    };

    frame = window.requestAnimationFrame(() => {
      frame = 0;
      alignHash(true);
      updateActiveSection();
    });
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.cancelAnimationFrame(frame);
      window.history.scrollRestoration = previousScrollRestoration;
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
      <div className="main-site">
        <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); content.current?.focus(); }}>Skip to content</a>
        <aside className="identity" aria-label="Profile and contact">
          <a className="identity-portrait-link" href="#about" aria-label="Back to About"><img className="identity-photo" src="/photos/portrait-soft-640.webp" width="640" height="427" alt="Portrait of Yuxuan Du in soft natural light" fetchPriority="high" decoding="async" /></a>
          <h1 className="identity-name">Yuxuan Du</h1>
          <p className="identity-opportunity">Seeking PhD opportunities <span>· 2027</span></p>
          <div className="identity-links">
            <a className="identity-email" href="mailto:yuxuan.du.sherry@gmail.com" title="yuxuan.du.sherry@gmail.com"><ContactIcon type="email" /><span>Email</span></a>
            <a href="https://www.linkedin.com/in/yuxuan-du-23015338a" target="_blank" rel="noreferrer" aria-label="Yuxuan Du on LinkedIn"><ContactIcon type="linkedin" />LinkedIn</a>
            <a href="/Yuxuan_Du_Academic_CV.pdf" target="_blank" rel="noreferrer" aria-label="View Yuxuan Du’s CV"><ContactIcon type="cv" />CV</a>
          </div>
        </aside>
        <header className="site-topbar">
          <nav className="section-nav" aria-label="Main navigation">
            {navigation.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined}>{item.label}</a>)}
          </nav>
        </header>

        <main className="content" id="main-content" ref={content} tabIndex={-1}>
          <section className="page-section about-page" id="about" aria-labelledby="about-heading">
            <header className="page-heading"><h2 id="about-heading">About me</h2></header>
            <div className="about-copy">
              <p className="about-lead">I’m Yuxuan Du, an early-career researcher working in human–computer interaction (HCI) and artificial intelligence (AI).</p>
              <p>I currently work with <a className="advisor-link" href="https://zhuoranlu.github.io/" target="_blank" rel="noreferrer">Prof. Zhuoran Lu</a> from <a className="advisor-link" href="https://www.hku.hk/" target="_blank" rel="noreferrer">the University of Hong Kong</a> on Human–AI Interaction research and collaborate with <a className="advisor-link" href="https://narechania.com/" target="_blank" rel="noreferrer">Prof. Arpit Narechania</a> at <a className="advisor-link" href="https://datavisards.com" target="_blank" rel="noreferrer">HKUST's DataVisards Lab</a> on AI-assisted sensemaking and interactive systems.</p>
              <div className="opportunity"><p><strong>I am currently preparing for PhD applications for 2027 and am open to new PhD opportunities and research collaborations.</strong> If you think our research interests overlap, feel free to <a href="mailto:yuxuan.du.sherry@gmail.com">email me</a>.</p></div>
              <h3 className="about-subheading">Research Interests</h3>
              <p>My research focuses on <strong>AI-mediated judgment and decision-making</strong>, particularly in two areas:</p>
              <ul className="research-sides"><li>AI-provided evidence and human judgment: How AI systems use evidence and how people interpret it when deciding whether to rely on AI.</li><li>AI agency in decision-making: How AI systems take on more active roles in decision-making, particularly when they make choices on users’ behalf.</li></ul>
              <h3 className="about-subheading">Education</h3>
              <p>I began doctoral study at the Hong Kong University of Science and Technology (HKUST) in 2025 with the Hong Kong Postgraduate Scholarship. I left the program in January 2026 following a change in funding.</p>
              <p>I received my Master’s degree in Management from Southeast University in 2025, with a GPA of 3.9/4.0. I completed my Bachelor’s degree in Engineering at Central South University in 2022, graduating in the top 2% of my cohort. During my undergraduate studies, I also received the National Scholarship awarded by the Ministry of Education of China.</p>
            </div>
          </section>

          <section className="page-section research-page" id="research" aria-labelledby="research-heading">
            <header className="page-heading"><h2 id="research-heading">Research</h2></header>
            <div className="research-group selected-group"><h3 className="group-heading">Selected Research</h3><ResearchList items={selected} /><p className="author-note">* Equal contribution.<span># Corresponding author</span></p></div>
            <div className="research-group ongoing-group"><h3 className="group-heading">Ongoing Research</h3><ResearchList items={ongoing} variant="ongoing" /></div>
          </section>

          <section className="page-section beyond-page" id="beyond" aria-labelledby="beyond-heading">
            <header className="page-heading"><h2 id="beyond-heading">Beyond Research</h2></header>
            <p className="beyond-copy">Outside research, strength training and bodybuilding are a big part of my life. I’m also an NSCA-Certified Personal Trainer (NSCA-CPT). I recently started bouldering and am still very much a beginner. I also enjoy dancing, hiking, drawing, and trying new things.</p>
            <div className="photo-journal">
              <figure className="journal-bouldering"><img src="/photos/bouldering-900.webp" srcSet="/photos/bouldering-450.webp 450w, /photos/bouldering-900.webp 900w" sizes={journalImageSizes} width="853" height="1138" alt="Yuxuan climbing an indoor bouldering wall" loading="lazy" decoding="async" /></figure>
              <figure className="journal-dance"><img src="/photos/dance-900.webp" srcSet="/photos/dance-450.webp 450w, /photos/dance-900.webp 900w" sizes={journalImageSizes} width="900" height="1200" alt="Yuxuan practising dance in a studio" loading="lazy" decoding="async" /></figure>
              <figure className="journal-matcha"><img src="/photos/matcha-900.webp" srcSet="/photos/matcha-450.webp 450w, /photos/matcha-900.webp 900w" sizes={journalImageSizes} width="900" height="1200" alt="Yuxuan whisking matcha in a ceramic bowl" loading="lazy" decoding="async" /></figure>
              <figure className="journal-hiking"><img src="/photos/hiking-900.webp" srcSet="/photos/hiking-450.webp 450w, /photos/hiking-900.webp 900w" sizes={journalImageSizes} width="900" height="1200" alt="Yuxuan hiking among snow-covered trees, holding trekking poles" loading="lazy" decoding="async" /></figure>
              <figure className="journal-drawing"><img src="/photos/drawing-900.webp" srcSet="/photos/drawing-450.webp 450w, /photos/drawing-900.webp 900w" sizes={journalImageSizes} width="900" height="1200" alt="An open sketchbook filled with hand-drawn plants beside a pen" loading="lazy" decoding="async" /></figure>
              <figure className="journal-outdoor"><img src="/photos/outdoor-climbing-900.webp" srcSet="/photos/outdoor-climbing-450.webp 450w, /photos/outdoor-climbing-900.webp 900w" sizes={journalImageSizes} width="900" height="1200" alt="Yuxuan climbing an outdoor rock face under a cloudy sky" loading="lazy" decoding="async" /></figure>
            </div>
          </section>
          <footer className="site-footer"><span>© {new Date().getFullYear()} Yuxuan Du<br />Last updated December 20, 2026</span></footer>
        </main>
      </div>
  );
}
