const stats = [
  { value: "01", label: "Learn with direction" },
  { value: "02", label: "Study with intelligence" },
  { value: "03", label: "Grow with insight" }
];

const pathways = [
  { number: "01", title: "Primary", note: "Build strong foundations", tone: "sage" },
  { number: "02", title: "Secondary", note: "Explore, practice, progress", tone: "blue" },
  { number: "03", title: "University", note: "Go deeper in your field", tone: "sand" }
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="ETHIOLEARN home">
          <span className="wordmark-symbol">e<span>.</span></span>
          <span className="wordmark-name">ETHIO<span>LEARN</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#academy">Academy</a>
          <a href="#study-lab">AI Study Lab</a>
          <a href="#approach">Our approach</a>
        </nav>
        <a className="header-action" href="#get-started">Get to know us <span>↗</span></a>
      </header>

      <section className="hero-2027">
        <div className="hero-grain" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A NEW LEARNING LANDSCAPE <span className="eyebrow-index">EST. 2027</span></div>
          <h1>Make room<br />for <em>what’s next.</em></h1>
          <p className="hero-lede">A more connected way to learn. Explore your curriculum, understand your materials, and build the confidence to go further.</p>
          <div className="hero-cta-row">
            <a className="button-solid" href="#academy">Explore the platform <span>↗</span></a>
            <a className="text-link" href="#study-lab">Meet your AI study partner <span>↓</span></a>
          </div>
          <div className="hero-footnote"><span className="footnote-star">✳</span><span>DESIGNED FOR EVERY STAGE OF THE ETHIOPIAN LEARNING JOURNEY</span></div>
        </div>

        <div className="hero-art" aria-label="Abstract preview of the ETHIOLEARN learning workspace">
          <div className="art-index">FIG. 01 <span>LEARNING, REIMAGINED</span></div>
          <div className="art-halo halo-a" />
          <div className="art-halo halo-b" />
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="orbit-dot" />
          <div className="study-window">
            <div className="window-top"><span className="window-brand"><i /> ETHIOLEARN / STUDY SPACE</span><span className="window-status">YOUR SPACE</span></div>
            <div className="window-content">
              <div className="window-kicker">TODAY’S FOCUS <span>↗</span></div>
              <div className="window-title">Understand<br /><em>the bigger picture.</em></div>
              <div className="window-rule" />
              <div className="window-bottom"><span><b>01</b> / LEARN</span><span><b>02</b> / PRACTICE</span><span><b>03</b> / GROW</span></div>
            </div>
          </div>
          <div className="floating-chip chip-top"><span className="chip-icon">✳</span><span><b>AI Study Lab</b><small>Your materials, understood</small></span></div>
          <div className="floating-chip chip-bottom"><span className="chip-icon chip-check">↗</span><span><b>Keep moving forward</b><small>Progress that makes sense</small></span></div>
          <div className="art-caption">A CONNECTED WORLD OF LEARNING <span>↗</span></div>
        </div>
        <div className="hero-side-label">ETHIOPIA · LEARNING FOR WHAT’S NEXT</div>
      </section>

      <section className="ticker" aria-label="Platform principles">
        <div>CURIOUS MINDS <span>✳</span> CLEARER LEARNING <span>✳</span> REAL PROGRESS <span>✳</span> MORE POSSIBILITIES <span>✳</span> CURIOUS MINDS <span>✳</span> CLEARER LEARNING <span>✳</span></div>
      </section>

      <section className="intro section-wrap" id="approach">
        <div className="section-label"><span>01</span> / THE ETHIOLEARN IDEA</div>
        <div className="intro-layout">
          <h2>Learning should feel<br />like <em>opening a door.</em></h2>
          <div className="intro-aside"><p>Not another collection of disconnected tools. One thoughtful environment where lessons, study materials, AI support, and progress work together.</p><span className="aside-mark">E / 01</span></div>
        </div>
        <div className="principle-grid">
          {stats.map((item) => <div className="principle" key={item.value}><span>{item.value}</span><b>{item.label}</b><i>↗</i></div>)}
        </div>
      </section>

      <section className="academy-feature" id="academy">
        <div className="academy-visual">
          <div className="visual-topline"><span>01 — HOMESCHOOL ACADEMY</span><span>STRUCTURE / DISCOVERY</span></div>
          <div className="academy-graphic">
            <div className="book-shape book-back" /><div className="book-shape book-front"><span>THE<br />NEXT<br /><i>CHAPTER</i></span><small>LEARNING COLLECTION / 001</small></div>
            <div className="graphic-stamp">LEARN<br />AT YOUR<br />OWN PACE</div>
            <div className="graphic-orbit" />
          </div>
          <div className="visual-bottomline"><span>CURRICULUM-LED LEARNING</span><span>FIG. 02</span></div>
        </div>
        <div className="feature-copy">
          <div className="section-label"><span>01</span> / HOMESCHOOL ACADEMY</div>
          <h2>A path that<br /><em>makes sense.</em></h2>
          <p>From primary foundations to university study, find your subjects, lessons, resources, and assessments in one organized learning space.</p>
          <ul className="feature-points"><li>Curriculum-led learning paths</li><li>Digital library and video lessons</li><li>Assignments, assessments, and progress</li><li>Teacher and parent connections</li></ul>
          <a className="underlined-link" href="#pathways">Explore learning paths <span>↗</span></a>
        </div>
      </section>

      <section className="lab-feature" id="study-lab">
        <div className="feature-copy lab-copy">
          <div className="section-label"><span>02</span> / AI STUDY LAB</div>
          <h2>Your notes.<br />A new <em>perspective.</em></h2>
          <p>Bring your PDFs, class notes, and learning materials. Turn them into a personal study system that helps you understand, remember, and practice.</p>
          <ul className="feature-points"><li>Smart notes and clear summaries</li><li>Flashcards and practice questions</li><li>Mock exams and revision plans</li><li>Source-aware AI explanations</li></ul>
          <a className="underlined-link" href="#get-started">Discover the Study Lab <span>↗</span></a>
        </div>
        <div className="lab-visual">
          <div className="lab-orb orb-one" /><div className="lab-orb orb-two" />
          <div className="lab-panel">
            <div className="lab-panel-head"><span>✳ YOUR AI STUDY SPACE</span><span className="panel-dot">● READY</span></div>
            <div className="upload-tile"><span className="file-icon">PDF</span><span><b>Biology · Chapter 04</b><small>Uploaded learning material · 18 pages</small></span><span className="file-check">✓</span></div>
            <div className="generated-label">BUILD A STUDY SET <span>✧</span></div>
            <div className="tool-grid"><div><i>≋</i><b>Study notes</b><small>Clear explanations</small></div><div><i>▤</i><b>Flashcards</b><small>Remember more</small></div><div><i>⌁</i><b>Practice quiz</b><small>Test your knowledge</small></div><div><i>✳</i><b>AI tutor</b><small>Ask and explore</small></div></div>
            <div className="panel-foot"><span>GROUNDED IN YOUR MATERIAL</span><span>01 / 04</span></div>
          </div>
          <div className="lab-note">YOUR MATERIAL<br />BECOMES YOUR<br /><em>ADVANTAGE.</em></div>
        </div>
      </section>

      <section className="pathways section-wrap" id="pathways">
        <div className="section-label"><span>03</span> / LEARNING THAT GROWS WITH YOU</div>
        <div className="pathways-head"><h2>One beginning.<br /><em>Many directions.</em></h2><p>Different stages. Different ambitions. A learning environment designed to meet you where you are.</p></div>
        <div className="pathway-cards">
          {pathways.map((path, index) => <article className={`path-card ${path.tone}`} key={path.number}><div className="path-top"><span>{path.number} / 03</span><span>↗</span></div><div className="path-symbol">{index === 0 ? "✳" : index === 1 ? "◌" : "⌘"}</div><h3>{path.title}</h3><p>{path.note}</p><div className="path-line" /></article>)}
        </div>
      </section>

      <section className="closing" id="get-started">
        <div className="closing-ring ring-one" /><div className="closing-ring ring-two" />
        <div className="section-label"><span>04</span> / YOUR NEXT CHAPTER</div>
        <h2>There’s more<br />to <em>understand.</em></h2>
        <p>Bring your curiosity. We’ll help you find the next step.</p>
        <a className="button-light" href="mailto:hello@ethiolearn.com?subject=ETHIOLEARN%20Early%20Access">Be part of the beginning <span>↗</span></a>
        <div className="closing-signature">ETHIOLEARN <span>LEARN / EXPLORE / BECOME</span></div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#"><span className="wordmark-symbol">e<span>.</span></span><span className="wordmark-name">ETHIO<span>LEARN</span></span></a>
        <span>Made for curious minds, everywhere.</span>
        <span>© {new Date().getFullYear()} ETHIOLEARN</span>
      </footer>
    </main>
  );
}
