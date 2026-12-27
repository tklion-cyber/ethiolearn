const exams = [
  { id: "grade-6", number: "01", title: "Grade 6 National Examination", level: "PRIMARY SCHOOL", description: "Build confidence across core primary subjects with structured revision, topic practice, and timed practice sets.", subjects: ["Mathematics", "English", "Afan Oromo / regional language", "Amharic", "Environmental Science", "Other curriculum subjects"], focus: ["Core concepts and foundational skills", "Reading comprehension and language use", "Problem-solving and applied questions", "Mixed-subject revision and exam readiness"] },
  { id: "grade-8", number: "02", title: "Grade 8 National Examination", level: "LOWER SECONDARY", description: "Prepare for the Grade 8 national examination with subject-by-subject review and practice. Subject coverage will be checked against the current applicable education authority framework.", subjects: ["Mathematics", "English", "Afan Oromo / regional language", "Amharic", "General Science", "Social Studies"], focus: ["Subject summaries and key definitions", "Worked examples and practice problems", "Reading, writing, and interpretation", "Timed mixed-topic practice"] },
  { id: "grade-12", number: "03", title: "Grade 12 University Entrance Examination", level: "UPPER SECONDARY", description: "A focused preparation space for students preparing for Ethiopia’s Grade 12 university entrance examination.", subjects: ["Mathematics", "English", "Physics", "Chemistry", "Biology", "History", "Geography", "Economics"], focus: ["Stream- and subject-based revision", "Concept mastery and worked solutions", "Past-paper style practice when verified", "Full-length timed mock examinations"] },
  { id: "exit", number: "04", title: "University Exit Examination", level: "HIGHER EDUCATION", description: "Prepare for field-specific exit examinations through organized discipline review, competency practice, and mock assessments.", subjects: ["Engineering and Technology", "Health Sciences", "Business and Economics", "Natural and Computational Sciences", "Social Sciences and Humanities", "Agriculture and related fields"], focus: ["Program-specific competency maps", "Core-course revision and concept checks", "Case-based and applied questions", "Timed comprehensive mock assessments"] }
];

function Wordmark() {
  return <a className="wordmark" href="/" aria-label="ETHIOLEARN home"><span className="wordmark-symbol">e<span>.</span></span><span className="wordmark-name">ETHIO<span>LEARN</span></span></a>;
}

export default function ExamPreparationPage() {
  return <main className="exam-page">
    <header className="site-header">
      <Wordmark />
      <nav className="main-nav" aria-label="Main navigation"><a href="/">Home</a><a href="#exam-paths">Exam pathways</a><a href="#how-it-works">How it works</a></nav>
      <a className="header-action" href="/demo">Explore demo <span>↗</span></a>
    </header>
    <section className="exam-hero">
      <div className="exam-hero-copy">
        <div className="section-label"><span>ETHIOLEARN / EXAM CENTER</span> · ETHIOPIA</div>
        <h1>Prepare with purpose.<br/><em>Walk in confident.</em></h1>
        <p>A dedicated preparation space for Ethiopia’s national and university exit examinations. Review the right subjects, practice consistently, and understand where to focus next.</p>
        <div className="exam-hero-actions"><a className="button-solid" href="#exam-paths">Choose your examination <span>↓</span></a><a className="text-link" href="#how-it-works">How preparation works ↗</a></div>
        <div className="exam-disclaimer">CURRICULUM-ALIGNED PREPARATION · VERIFIED MATERIALS · PRACTICE WITH PURPOSE</div>
      </div>
      <div className="exam-hero-art"><div className="exam-orbit"/><div className="exam-paper"><span>ETHIOLEARN / EXAM PREP</span><b>YOUR<br/>NEXT<br/><em>SUCCESS.</em></b><i>REVISE · PRACTICE · PROGRESS</i></div><div className="exam-floating-note"><b>04</b><span>EXAM PATHWAYS<br/>ONE STUDY SPACE</span></div></div>
    </section>
    <section className="exam-intro section-wrap" id="exam-paths">
      <div className="section-label"><span>01</span> / SELECT YOUR EXAMINATION</div>
      <div className="detail-intro"><h2>One goal.<br/><em>The right preparation.</em></h2><p>Choose the examination you are preparing for. Each pathway organizes revision around the relevant education level and subject area.</p></div>
      <div className="exam-path-grid">{exams.map(exam=><article className="exam-path-card" key={exam.id} id={exam.id}>
        <div className="exam-card-top"><span>{exam.number} / 04</span><span>{exam.level}</span></div>
        <h3>{exam.title}</h3><p>{exam.description}</p>
        <div className="exam-card-block"><b>SUBJECT AREAS</b><div className="exam-subjects">{exam.subjects.map(subject=><span key={subject}>{subject}</span>)}</div></div>
        <div className="exam-card-block"><b>PREPARATION FOCUS</b><ul>{exam.focus.map(item=><li key={item}>{item}</li>)}</ul></div>
        <a className="underlined-link" href={"/demo?tab=academy&exam="+exam.id}>Explore study preview <span>↗</span></a>
      </article>)}</div>
      <p className="exam-curriculum-note">Subject lists are indicative and must be checked against the current Ministry of Education, regional education bureau, and relevant university requirements before being labeled official. ETHIOLEARN will clearly identify verified official materials, educator-created resources, and practice content.</p>
    </section>
    <section className="exam-process" id="how-it-works"><div className="section-wrap">
      <div className="section-label"><span>02</span> / A CLEAR PREPARATION ROUTINE</div>
      <div className="detail-intro"><h2>Know what to study.<br/><em>Know how you’re doing.</em></h2><p>Exam preparation should turn a big goal into a practical study routine.</p></div>
      <div className="exam-steps">
        <article><span>01</span><h3>Choose your pathway</h3><p>Select Grade 6, Grade 8, Grade 12, or your university exit examination.</p></article>
        <article><span>02</span><h3>Review subjects</h3><p>Study organized topics, notes, explanations, and approved learning materials.</p></article>
        <article><span>03</span><h3>Practice actively</h3><p>Answer topic questions, review solutions, and attempt timed mock examinations.</p></article>
        <article><span>04</span><h3>Track your readiness</h3><p>Use results and topic feedback to decide what to revise next.</p></article>
      </div>
      <div className="exam-bottom-cta"><div><b>Ready to start preparing?</b><span>Explore the interactive learning and assessment preview.</span></div><a className="button-solid" href="/demo?tab=academy">Open study preview <span>↗</span></a></div>
    </div></section>
    <footer className="site-footer"><Wordmark/><span>© {new Date().getFullYear()} ETHIOLEARN · MADE FOR CURIOUS MINDS</span><a href="/">BACK TO HOME ↑</a></footer>
  </main>;
}
