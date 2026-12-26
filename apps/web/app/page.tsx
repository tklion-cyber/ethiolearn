const features = [
  {
    number: "01",
    title: "Learn with structure",
    description:
      "Explore learning paths organized around education levels, subjects, courses, units, and lessons."
  },
  {
    number: "02",
    title: "Study with your own materials",
    description:
      "Turn class notes and documents into revision notes, flashcards, practice questions, and mock exams."
  },
  {
    number: "03",
    title: "See your progress",
    description:
      "Understand what you have mastered, what needs attention, and where to focus next."
  }
];

const pathways = [
  { title: "Primary", detail: "Build strong foundations", icon: "✳" },
  { title: "Secondary", detail: "Grow skills and confidence", icon: "◈" },
  { title: "University", detail: "Go deeper in your field", icon: "⌘" }
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="ETHIOLEARN home">
          <span className="brand-mark">E</span>
          <span>ETHIO<span className="brand-light">LEARN</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#academy">Academy</a>
          <a href="#study-lab">AI Study Lab</a>
          <a href="#pathways">Learning paths</a>
        </nav>
        <a className="nav-cta" href="#get-started">Explore platform <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> A NEW WAY TO LEARN</div>
          <h1>Your learning.<br /><em>Without limits.</em></h1>
          <p className="hero-description">
            One place to learn, understand, and move forward. Discover structured
            education and an AI study companion built for the Ethiopian learning journey.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#get-started">Discover ETHIOLEARN <span>↗</span></a>
            <a className="button-quiet" href="#academy">Explore the academy <span>↓</span></a>
          </div>
          <div className="hero-proof">
            <div className="proof-icon">✦</div>
            <div><strong>One connected learning space</strong><small>Academy · AI Study Lab · Insights</small></div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration of the ETHIOLEARN learning workspace">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="floating-note note-top"><span className="note-icon">✧</span><span><b>Learn smarter</b><small>Personalized study flow</small></span></div>
          <div className="learning-card">
            <div className="card-topline"><span>YOUR LEARNING SPACE</span><span className="live-dot">● LIVE CONCEPT</span></div>
            <div className="learning-glyph"><div className="glyph-book">▱</div><div className="glyph-spark">✳</div></div>
            <div className="learning-card-title">A clearer path<br />to understanding.</div>
            <div className="mini-progress"><span /></div>
            <div className="card-bottom"><span>ACADEMY + AI</span><span>01 / 03</span></div>
          </div>
          <div className="floating-note note-bottom"><span className="note-icon green">✓</span><span><b>Keep your momentum</b><small>Every step counts</small></span></div>
          <div className="visual-caption">BUILT AROUND THE WAY YOU LEARN</div>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>

      <section className="trust-strip">
        <span>ONE PLATFORM</span><i /> <span>EVERY LEARNING STAGE</span><i /> <span>YOUR MATERIALS, YOUR PROGRESS</span><i /> <span>MADE FOR LEARNING IN ETHIOPIA</span>
      </section>

      <section className="section intro-section" id="academy">
        <div className="section-kicker">01 / THE ECOSYSTEM</div>
        <div className="intro-grid">
          <h2>Two powerful spaces.<br /><em>One learning journey.</em></h2>
          <p>Move naturally between structured lessons and focused study. What you learn in the Academy can become the starting point for deeper practice in the Study Lab.</p>
        </div>
        <div className="module-grid">
          <article className="module-card academy-card">
            <div className="module-meta"><span>01 — STRUCTURED LEARNING</span><span className="module-arrow">↗</span></div>
            <div className="module-symbol academy-symbol"><span>▤</span><i>✦</i></div>
            <h3>Homeschool<br /><em>Academy</em></h3>
            <p>Curriculum, courses, lessons, learning resources, and assessments organized in one clear place.</p>
            <a href="#pathways">Explore the Academy <span>→</span></a>
          </article>
          <article className="module-card lab-card" id="study-lab">
            <div className="module-meta"><span>02 — INTELLIGENT STUDY</span><span className="module-arrow">↗</span></div>
            <div className="module-symbol lab-symbol"><span>✳</span><i>⌁</i></div>
            <h3>AI Study<br /><em>Lab</em></h3>
            <p>Transform your notes and documents into useful study tools, with explanations grounded in your materials.</p>
            <a href="#get-started">Discover the Study Lab <span>→</span></a>
          </article>
        </div>
      </section>

      <section className="feature-section">
        <div className="section feature-heading">
          <div><div className="section-kicker">02 / A BETTER STUDY RHYTHM</div><h2>Make every study<br /><em>session count.</em></h2></div>
          <p>Less time searching for what to do next. More time understanding, practicing, and building confidence.</p>
        </div>
        <div className="feature-list">
          {features.map((feature) => (
            <article className="feature-row" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-plus">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section pathways-section" id="pathways">
        <div className="section-kicker">03 / YOUR NEXT CHAPTER</div>
        <div className="pathways-heading"><h2>Wherever you are,<br /><em>keep moving.</em></h2><p>Learning experiences designed to grow with you—from early foundations to advanced study.</p></div>
        <div className="pathway-grid">
          {pathways.map((pathway, index) => (
            <article className="pathway-card" key={pathway.title}>
              <div className="pathway-top"><span>0{index + 1}</span><span>{pathway.icon}</span></div>
              <h3>{pathway.title}</h3><p>{pathway.detail}</p><span className="pathway-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section" id="get-started">
        <div className="closing-orb" />
        <div className="section-kicker">04 / THE JOURNEY STARTS HERE</div>
        <h2>Curiosity is a<br /><em>powerful beginning.</em></h2>
        <p>ETHIOLEARN brings your learning world together. Explore what is possible.</p>
        <a className="button-light" href="mailto:hello@ethiolearn.com?subject=ETHIOLEARN%20Early%20Access">Request early access <span>↗</span></a>
        <div className="closing-wordmark">ETHIOLEARN<span>®</span></div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">E</span><span>ETHIO<span className="brand-light">LEARN</span></span></a>
        <span>Learning grows when opportunity is shared.</span>
        <span>© {new Date().getFullYear()} ETHIOLEARN</span>
      </footer>
    </main>
  );
}
