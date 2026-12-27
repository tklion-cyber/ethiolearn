const pathways = [
  { number: "01", title: "High School Preparatory", note: "Build strong foundations, prepare for exams, and strengthen subject confidence.", tags: "GRADE 11 · GRADE 12", tone: "sage", href: "/exam-preparation#grade-12" },
  { number: "02", title: "University", note: "Organize courses by institution, program, academic year, and semester.", tags: "PROGRAM · YEAR · SEMESTER", tone: "blue", href: "/demo?tab=academy" },
  { number: "03", title: "Master’s", note: "Support advanced study, research reading, critical thinking, and academic writing.", tags: "DISCIPLINE · RESEARCH · COURSEWORK", tone: "sand", href: "/demo?tab=academy" }
];

const modules = [
  { number: "01", title: "Homeschool Academy", text: "A structured learning environment with courses, lessons, learning outcomes, and subject pathways.", points: ["Curriculum and course catalog", "Units, chapters, and lesson pages", "Course enrollment and study plans", "Assignments and learning activities"], href: "/demo?tab=academy" },
  { number: "02", title: "AI Study Lab", text: "Transform your own learning materials into useful revision tools, with source-aware explanations.", points: ["Study notes and summaries", "Flashcards and revision sets", "Practice questions and mock exams", "Step-by-step AI tutoring"], href: "/demo?tab=study-lab" },
  { number: "03", title: "Digital Library", text: "Find and organize educational resources with clear ownership, subject tags, and content status.", points: ["Textbooks and reference materials", "Teacher notes and presentations", "Worksheets and past papers", "Search, filters, and saved resources"], href: "/demo?tab=library" },
  { number: "04", title: "Assessment Center", text: "Practice, submit work, review feedback, and understand what to improve next.", points: ["Quizzes and question banks", "Assignments and submissions", "Attempt history and feedback", "Topic-level strengths and gaps"], href: "/exam-preparation" },
  { number: "05", title: "Learning Insights", text: "Turn learning activity into understandable progress information for each authorized role.", points: ["Course and lesson completion", "Assessment history and trends", "Study goals and reminders", "Actionable revision suggestions"], href: "/demo?tab=progress" },
  { number: "06", title: "Offline Learning", text: "Keep selected resources available when the connection is unreliable, then sync eligible activity later.", points: ["Saved notes and study packs", "Approved downloadable resources", "Offline progress queue", "Visible sync and conflict status"], href: "/demo?tab=library" }
];

const audiences = [
  { id: "students", title: "For students", text: "A personal learning space to organize courses, find materials, study smarter, complete assessments, and see progress.", items: ["Personal course dashboard", "Academic profile and semester selection", "Private study workspace", "Saved resources and learning history"] },
  { id: "teachers", title: "For teachers", text: "A dedicated teaching workspace to prepare materials, support classes, and follow learner progress.", items: ["Upload notes, PDFs, slides, and worksheets", "Build question banks, quizzes, and assignments", "Organize resources by class and course", "Review submissions and publish feedback"] },
  { id: "guardians", title: "For parents & guardians", text: "A scoped view of a linked learner’s progress, upcoming work, and learning activity.", items: ["Verified learner linking", "Progress summaries and milestones", "Upcoming assignment visibility", "Privacy-aware access controls"] },
  { id: "administrators", title: "For administrators", text: "A controlled operations space for managing people, academic structures, content quality, and platform activity.", items: ["User and role administration", "Institution, program, and course setup", "Content review and approval", "Audit records and platform insights"] }
];

const faqs = [
  ["Who can view the ETHIOLEARN website?", "The public website and product information are intended to be viewable by everyone. You should not need a GitHub, Google, or Vercel account just to browse the website."],
  ["Do I need an account to use learning features?", "A personal ETHIOLEARN account is required for private learning features such as saved progress, course enrollment, private uploads, submissions, and role-specific workspaces."],
  ["How does student registration work?", "The planned student flow starts with an email address and password, followed by email verification. Students then select High School Preparatory, University, or Master’s, choose their field or program, set their grade or academic year and semester where applicable, and select their courses."],
  ["Can teachers upload their own materials?", "The teacher workspace is designed for authorized teachers to organize notes, presentations, worksheets, question banks, quizzes, and other resources by class, subject, course, unit, and lesson. Teachers should review AI-assisted adaptations before publishing them."],
  ["Does the AI tutor use my own documents?", "The intended Study Lab workflow uses selected, authorized learning materials as context. Generated explanations should show source references where available and clearly identify when an answer goes beyond the supplied material."],
  ["Will ETHIOLEARN work with slow or unreliable internet?", "The product is designed for mobile-first, low-bandwidth use. The planned offline scope includes previously downloaded approved materials and saved study resources, with eligible activity synchronized when connectivity returns."],
  ["Which languages will be supported?", "English is the initial interface language. The platform is being structured for localization, including Amharic and additional Ethiopian languages as translations are reviewed."],
  ["Are all resources official curriculum materials?", "No. ETHIOLEARN must distinguish institution-approved or official resources from teacher-created materials and AI-generated supplementary content. A resource should only be labeled official after verification and approval."]
];

function Wordmark({ footer = false }: { footer?: boolean }) {
  return <a className={"wordmark" + (footer ? " footer-wordmark" : "")} href="/" aria-label="ETHIOLEARN home">
    <span className="wordmark-symbol">e<span>.</span></span>
    <span className="wordmark-name">ETHIO<span>LEARN</span></span>
  </a>;
}

export default function HomePage() {
  return (
    <main id="top">
      <header className="site-header">
        <Wordmark />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#pathways">Study pathways</a>
          <a href="#roles">Who it serves</a>
          <a href="/exam-preparation">Exam preparation</a>
          <a href="#trust">Trust & safety</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="header-action" href="/demo">Explore demo <span>↗</span></a>
      </header>

      <section className="hero-2027">
        <div className="hero-grain" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE LEARNING SPACE THAT GROWS WITH YOU <span className="eyebrow-index">ETHIOLEARN</span></div>
          <h1>Learn with purpose.<br /><em>Go further.</em></h1>
          <p className="hero-lede">One connected learning platform for students, teachers, and learning communities in Ethiopia. Explore courses, organize resources, study with AI assistance, and make progress you can understand.</p>
          <div className="hero-cta-row">
            <a className="button-solid" href="/demo">Explore the platform <span>↗</span></a>
            <a className="text-link" href="#platform">See what’s included <span>↓</span></a>
          </div>
          <div className="hero-footnote"><span className="footnote-star">✳</span><span>ACADEMY · STUDY LAB · LIBRARY · INSIGHTS</span></div>
        </div>

        <div className="hero-art" aria-label="ETHIOLEARN learning workspace illustration">
          <div className="art-index">FIG. 01 <span>ONE CONNECTED LEARNING SPACE</span></div>
          <div className="art-halo halo-a" /><div className="art-halo halo-b" />
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit-dot" />
          <div className="study-window">
            <div className="window-top"><span className="window-brand"><i /> ETHIOLEARN / MY LEARNING</span><span className="window-status">YOUR SPACE</span></div>
            <div className="window-content">
              <div className="window-kicker">YOUR LEARNING JOURNEY <span>↗</span></div>
              <div className="window-title">Understand<br /><em>more. Every day.</em></div>
              <div className="window-rule" />
              <div className="window-bottom"><span><b>01</b> / LEARN</span><span><b>02</b> / PRACTICE</span><span><b>03</b> / GROW</span></div>
            </div>
          </div>
          <a className="floating-chip chip-top" href="/demo?tab=study-lab" aria-label="Open AI Study Lab preview"><span className="chip-icon">✳</span><span><b>AI Study Lab</b><small>Study from your materials</small></span></a>
          <a className="floating-chip chip-bottom" href="/demo?tab=progress" aria-label="Open learning insights preview"><span className="chip-icon chip-check">↗</span><span><b>Learning insights</b><small>Progress with direction</small></span></a>
          <div className="art-caption">MADE FOR CURIOUS MINDS <span>↗</span></div>
        </div>
        <div className="hero-side-label">ETHIOPIA · LEARNING WITHOUT LIMITS</div>
      </section>

      <section className="ticker" aria-label="Platform principles"><div>CURIOUS MINDS <span>✳</span> STRUCTURED LEARNING <span>✳</span> BETTER STUDY HABITS <span>✳</span> REAL PROGRESS <span>✳</span> CURIOUS MINDS <span>✳</span> STRUCTURED LEARNING <span>✳</span></div></section>

      <section className="intro section-wrap" id="platform">
        <div className="section-label"><span>01</span> / ONE PLATFORM, CONNECTED TOOLS</div>
        <div className="intro-layout">
          <h2>Everything you need<br />to make learning <em>make sense.</em></h2>
          <div className="intro-aside"><p>ETHIOLEARN brings academic structure, teaching resources, AI-assisted study, assessments, and learning insights into one organized environment—so the next step is easier to find.</p><span className="aside-mark">A CONNECTED LEARNING ECOSYSTEM</span></div>
        </div>
        <div className="principle-grid">
          <div className="principle"><span>01</span><b>Find the right learning path</b><i>↗</i></div>
          <div className="principle"><span>02</span><b>Turn materials into understanding</b><i>↗</i></div>
          <div className="principle"><span>03</span><b>Track effort and progress</b><i>↗</i></div>
        </div>
      </section>

      <section className="platform-details section-wrap">
        <div className="section-label"><span>02</span> / THE PLATFORM, IN DETAIL</div>
        <div className="detail-intro"><h2>Six connected parts.<br /><em>One learning journey.</em></h2><p>Each module has a clear purpose. Together, they support learning before class, during study, and while reviewing progress.</p></div>
        <div className="module-grid">
          {modules.map((item) => <a href={item.href} className="module-card module-card-link" key={item.number} aria-label={"Open " + item.title}>
            <div className="module-top"><span>{item.number} / 06</span><span>ETHIOLEARN ↗</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
          <span className="module-card-action">Explore module ↗</span>
          </a>)}
        </div>
      </section>

      <section className="academy-feature" id="academy">
        <div className="academy-visual">
          <div className="visual-topline"><span>01 — HOMESCHOOL ACADEMY</span><span>STRUCTURE / DISCOVERY</span></div>
          <div className="academy-graphic"><div className="book-shape book-back" /><div className="book-shape book-front"><span>THE<br />NEXT<br /><i>CHAPTER</i></span><small>LEARNING COLLECTION / 001</small></div><div className="graphic-stamp">LEARN<br />AT YOUR<br />OWN PACE</div><div className="graphic-orbit" /></div>
          <div className="visual-bottomline"><span>CURRICULUM-LED LEARNING</span><span>FIG. 02</span></div>
        </div>
        <div className="feature-copy">
          <div className="section-label"><span>03</span> / HOMESCHOOL ACADEMY</div>
          <h2>A path that<br /><em>makes sense.</em></h2>
          <p>Start with your education pathway, select the subjects or courses you are taking, and bring your learning into one structured space.</p>
          <ul className="feature-points"><li>Academic levels, programs, and course catalogs</li><li>Subjects, units, chapters, and lesson pages</li><li>Learning outcomes and recommended study order</li><li>Assignments, assessments, and teacher resources</li><li>Course progress and saved learning activity</li></ul>
          <a className="underlined-link" href="/exam-preparation">Explore national exam preparation <span>↗</span></a>
        </div>
      </section>

      <section className="lab-feature" id="study-lab">
        <div className="feature-copy lab-copy">
          <div className="section-label"><span>04</span> / AI STUDY LAB</div>
          <h2>Your materials.<br />A clearer <em>way forward.</em></h2>
          <p>Bring your PDFs, class notes, presentations, and learning documents. Build a study set around the material you are actually using.</p>
          <ul className="feature-points"><li>Structured notes and chapter summaries</li><li>Flashcards for definitions and key concepts</li><li>Multiple-choice, short-answer, and revision questions</li><li>Mock exams and personalized revision plans</li><li>Step-by-step explanations with source references where available</li></ul>
          <a className="underlined-link" href="/demo?tab=study-lab">Explore the interactive preview <span>↗</span></a>
        </div>
        <div className="lab-visual">
          <div className="lab-orb orb-one" /><div className="lab-orb orb-two" />
          <div className="lab-panel">
            <div className="lab-panel-head"><span>✳ YOUR AI STUDY SPACE</span><span className="panel-dot">● STUDY TOOLS</span></div>
            <div className="upload-tile"><span className="file-icon">PDF</span><span><b>Biology · Chapter 04</b><small>Example learning material · 18 pages</small></span><span className="file-check">✓</span></div>
            <div className="generated-label">TURN MATERIAL INTO A STUDY SET <span>✧</span></div>
            <div className="tool-grid"><div><i>≋</i><b>Study notes</b><small>Key ideas, clearly set out</small></div><div><i>▤</i><b>Flashcards</b><small>Recall and revision</small></div><div><i>⌁</i><b>Practice quiz</b><small>Check understanding</small></div><div><i>✳</i><b>AI tutor</b><small>Ask, explore, understand</small></div></div>
            <div className="panel-foot"><span>SOURCE-AWARE STUDY SUPPORT</span><span>04 TOOLS</span></div>
          </div>
          <div className="lab-note">YOUR MATERIAL<br />BECOMES YOUR<br /><em>STUDY ADVANTAGE.</em></div>
        </div>
      </section>

      <section className="pathways section-wrap" id="pathways">
        <div className="section-label"><span>05</span> / CHOOSE YOUR LEARNING PATH</div>
        <div className="pathways-head"><h2>One beginning.<br /><em>Many directions.</em></h2><p>Choose the academic pathway that reflects where you are now. Your dashboard and course selections should follow your learning context.</p></div>
        <div className="pathway-cards">
          {pathways.map((path) => <a href={path.href} className={"path-card " + path.tone + " path-card-link"} key={path.number}><div className="path-top"><span>{path.number} / 03</span><span>↗</span></div><div className="path-symbol">{path.number === "01" ? "✳" : path.number === "02" ? "◌" : "⌘"}</div><h3>{path.title}</h3><p>{path.note}</p><small className="path-tags">{path.tags}</small><div className="path-line" /><span className="path-card-action">Explore pathway ↗</span></a>)}
        </div>
        <div className="exam-banner"><div><span>ETHIOPIAN NATIONAL EXAMINATIONS</span><h3>Prepare for the next big step.</h3><p>Dedicated preparation for Grade 6, Grade 8, Grade 12, and university exit examinations.</p></div><a className="button-solid" href="/exam-preparation">Visit Exam Preparation Center <span>↗</span></a></div>
        <p className="pathway-footnote">Course catalogs, academic structures, and available materials are intended to be configurable by institution and program—not locked to one fixed course list.</p>
      </section>

      <section className="audience-section" id="roles">
        <div className="section-wrap">
          <div className="section-label"><span>06</span> / A SPACE FOR EVERY ROLE</div>
          <div className="detail-intro"><h2>Different responsibilities.<br /><em>One shared ecosystem.</em></h2><p>ETHIOLEARN adapts the workspace to each role. People only see the records, classes, learners, and tools they are authorized to access.</p></div>
          <div className="audience-grid">
            {audiences.map((audience) => <article className="audience-card" id={audience.id} key={audience.id}>
              <span className="audience-index">{audience.title.toUpperCase()}</span><h3>{audience.title}</h3><p>{audience.text}</p>
              <ul>{audience.items.map(item => <li key={item}>{item}</li>)}</ul>
              <a href={"/demo?role=" + (audience.id === "guardians" ? "parent" : audience.id === "administrators" ? "admin" : audience.id.slice(0,-1))} className="underlined-link">View role preview <span>↗</span></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="onboarding-section section-wrap" id="getting-started">
        <div className="section-label"><span>07</span> / GETTING STARTED</div>
        <div className="detail-intro"><h2>A clear start.<br /><em>A more personal space.</em></h2><p>Student onboarding is designed to collect only the academic information needed to shape a relevant learning dashboard.</p></div>
        <div className="onboarding-steps">
          {[
            ["01","Create your account","Enter your email address and choose a secure password."],
            ["02","Verify your email","Confirm your address before activating the student account."],
            ["03","Choose your pathway","Select High School Preparatory, University, or Master’s."],
            ["04","Set your academic profile","Choose your field or program, grade or academic year, and semester where relevant."],
            ["05","Select your courses","Choose the courses you are currently studying; update them as your academic journey changes."],
            ["06","Enter your learning space","Open a dashboard organized around your selected courses, resources, and study tools."]
          ].map(step => <article className="onboarding-step" key={step[0]}><span>{step[0]}</span><div><h3>{step[1]}</h3><p>{step[2]}</p></div></article>)}
        </div>
      </section>

      <section className="trust-section" id="trust">
        <div className="section-wrap">
          <div className="section-label"><span>08</span> / BUILT AROUND TRUST</div>
          <div className="detail-intro"><h2>Learning support<br /><em>with responsibility.</em></h2><p>Education platforms handle personal work, private documents, and learner records. Privacy and content quality must be part of the product—not an afterthought.</p></div>
          <div className="trust-grid">
            <article><span>01 / PRIVACY</span><h3>Private by design</h3><p>Student uploads, submissions, and personal progress belong in protected spaces. Access should be checked on the server and at the data layer.</p></article>
            <article><span>02 / CONTENT QUALITY</span><h3>Clear content provenance</h3><p>Official or approved materials, teacher-created resources, and AI-generated supplementary content must be visibly distinguished.</p></article>
            <article><span>03 / AI TRANSPARENCY</span><h3>Understand where answers come from</h3><p>AI-generated study help should cite source pages where possible, disclose uncertainty, and never pretend unsupported content is official.</p></article>
            <article><span>04 / ACCESSIBILITY</span><h3>Designed for real conditions</h3><p>Responsive screens, readable typography, low-bandwidth experiences, and offline access to eligible saved materials are core priorities.</p></article>
            <article><span>05 / ROLE CONTROL</span><h3>Access that matches responsibility</h3><p>Teachers are scoped to assigned courses; guardians see only linked learners; administrators use controlled privileged tools.</p></article>
            <article><span>06 / LEARNER OWNERSHIP</span><h3>Respect learner data</h3><p>Account, download, and deletion workflows should be clear, and sensitive records should not be exposed through public links.</p></article>
          </div>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div className="section-label"><span>09</span> / FREQUENTLY ASKED QUESTIONS</div>
        <div className="detail-intro"><h2>Good questions.<br /><em>Clear answers.</em></h2><p>Learn how the public website, student accounts, teacher tools, AI Study Lab, and learning resources fit together.</p></div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section className="closing" id="get-started">
        <div className="closing-ring ring-one" /><div className="closing-ring ring-two" />
        <div className="section-label"><span>10</span> / YOUR NEXT CHAPTER</div>
        <h2>Make your next<br />step <em>count.</em></h2>
        <p>Explore the ETHIOLEARN experience and see how its learning spaces fit together.</p>
        <a className="button-light" href="/demo">Explore the interactive demo <span>↗</span></a>
        <div className="closing-signature">ETHIOLEARN <span>LEARN / EXPLORE / BECOME</span></div>
      </section>

      <footer className="site-footer site-footer-expanded">
        <div className="footer-main"><div><Wordmark footer /><p>A connected learning environment for students, teachers, and learning communities in Ethiopia.</p></div>
          <div className="footer-column"><b>EXPLORE</b><a href="#platform">Platform</a><a href="#pathways">Study pathways</a><a href="/demo?tab=study-lab">AI Study Lab</a><a href="/exam-preparation">Exam preparation</a><a href="#faq">FAQ</a></div>
          <div className="footer-column"><b>FOR THE COMMUNITY</b><a href="#students">Students</a><a href="#teachers">Teachers</a><a href="#guardians">Parents & guardians</a><a href="#administrators">Administrators</a></div>
          <div className="footer-column"><b>GET STARTED</b><a href="/demo">Explore demo</a><a href="#getting-started">Student onboarding</a><a href="#trust">Privacy & safety</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ETHIOLEARN. ALL RIGHTS RESERVED.</span><span>MADE FOR CURIOUS MINDS, EVERYWHERE.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
