import "./App.css";
import profileImage from "./assets/profile.jpg";

const links = {
  email: "mailto:bekaryserezep05@gmail.com",
  github: "https://github.com/Erezhep",
  linkedin: "https://www.linkedin.com/in/bekarys-erezhep-b21786267",
  telegram: "https://t.me/Bekarys_Askaruly",
  cv: "/CV_Bekarys_Erezhep.pdf",
};

const projects = [
  {
    title: "Urban area segmentation from satellite imagery",
    meta: "2026, bachelor's thesis",
    stack: "PyTorch, U-Net, DeepLabV3+",
    text: [
      "Semantic segmentation of built-up urban areas in satellite images. I trained and compared U-Net and DeepLabV3+-based architectures in PyTorch and evaluated how well each one separates urban areas from the rest of the scene.",
    ],
    link: { label: "Code on GitHub", href: "https://github.com/Erezhep/satellite-image-segmentation" },
  },
  {
    title: "Hospital readmission prediction",
    meta: "2026, master's course project, team of three",
    stack: "Python, scikit-learn, Streamlit, Git",
    text: [
      "Predicts whether a diabetic patient returns to hospital within 30 days, using the UCI Diabetes 130-US Hospitals dataset with more than 100,000 hospital encounters.",
      "We cleaned and encoded the data, handled the class imbalance and compared several models, building the pipeline step by step through branches and pull requests. The result runs as a Streamlit app.",
    ],
    link: null,
  },
  {
    title: "FLL schedule optimizer",
    meta: "2025",
    stack: "Python, Flask, Pandas",
    text: [
      "A web app that turns team data from an Excel file into a robotics competition schedule, with constraint handling and conflict resolution.",
    ],
    link: { label: "Code on GitHub", href: "https://github.com/Erezhep/fll-schedule-optimizer" },
  },
  {
    title: "Decision support for venture investors",
    meta: "2026–2028, master's thesis, in progress",
    stack: "Python, scikit-learn, Monte Carlo simulation",
    text: [
      "An investor usually sees one average expected return. My thesis combines machine learning estimates of how likely a startup is to reach its next funding round with Monte Carlo simulation of a whole portfolio, to show the full range of outcomes and the risk of loss (VaR, CVaR).",
    ],
    link: null,
  },
];

const experience = [
  {
    role: "Machine learning intern",
    place: "ITechResearch, Astana Hub",
    where: "Remote",
    dates: "Jan – May 2026",
    points: [
      "Trained and evaluated classification, regression and ensemble models in scikit-learn and deep learning models in PyTorch.",
      "Prepared image datasets for computer vision tasks and automated preprocessing in Python.",
      "Feature engineering and model evaluation: validation splits, metric choice and error analysis.",
    ],
  },
  {
    role: "Mathematics teacher",
    place: "Aiplus",
    where: "Astana",
    dates: "Nov 2024 – Jul 2026",
    points: [
      "Prepared school students for the NIS, UNT and BIL entrance exams.",
      "Tracked results in Excel and Power BI to find weak topics and adapt lessons.",
    ],
  },
];

const education = [
  {
    title: "M.Sc. in Applied Artificial Intelligence",
    place: "Astana IT University",
    dates: "2026 – 2028",
    note: "In progress.",
  },
  {
    title: "B.Sc. in Information Technology",
    place: "Astana International University",
    dates: "2022 – 2026",
    note: "GPA 3.64 / 4.00. Thesis on urban area segmentation from satellite imagery.",
  },
];

const recognition = [
  "Best Student award, AIU-Fest 2025",
  "3rd place, Republican Olympiad",
  "Machine Learning Professional certificate, 390 hours (Tech Orda / ITechResearch, 2026)",
];

const skills = [
  { group: "Machine learning", items: "PyTorch, scikit-learn, CNNs (U-Net, DeepLabV3+), image segmentation, feature engineering, model evaluation" },
  { group: "Data", items: "Python, SQL, PostgreSQL, Pandas, NumPy, Power BI" },
  { group: "Apps and tools", items: "Flask, Streamlit, REST APIs, LLM APIs (Claude), Docker, Linux, Git" },
  { group: "Languages", items: "Kazakh (native), Russian (fluent), English (B1, IELTS Academic in December 2026)" },
];

function Section({ id, title, children }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <h2 className="section-title" id={`${id}-title`}>{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="topbar">
        <a className="topbar-name" href="#top">Bekarys Erezhep</a>
        <nav aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <div className="hero" id="top">
          <div className="hero-text">
            <h1 className="name">Bekarys<br />Erezhep</h1>
            <p className="lead">
              Machine learning engineer in Astana. I work on computer vision and
              tabular data in PyTorch and scikit-learn, from raw data to a model
              someone can actually use.
            </p>
            <p className="intro">
              Master's student in Applied AI at Astana IT University. Before that:
              a degree in Information Technology, an ML internship at
              ITechResearch, and almost two years of teaching mathematics.
            </p>
            <p className="status">Looking for a junior ML or data role in Astana or remote.</p>
            <ul className="hero-links">
              <li><a href={links.email}>Email</a></li>
              <li><a href={links.github}>GitHub</a></li>
              <li><a href={links.linkedin}>LinkedIn</a></li>
              <li><a href={links.telegram}>Telegram</a></li>
              <li><a href={links.cv} download>Download CV (PDF)</a></li>
            </ul>
          </div>
          <figure className="portrait">
            <img
              src={profileImage}
              alt="Bekarys Erezhep at a desk with a laptop in a university classroom"
              width="1000"
              height="1250"
            />
          </figure>
        </div>

        <Section id="projects" title="Projects">
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.title}>
                <h3>{p.title}</h3>
                <p className="meta">{p.meta}</p>
                {p.text.map((t, i) => (
                  <p className="project-text" key={i}>{t}</p>
                ))}
                <p className="stack">{p.stack}</p>
                {p.link && (
                  <a className="text-link" href={p.link.href}>{p.link.label}</a>
                )}
              </article>
            ))}
          </div>
          <p className="more">
            Smaller classification and regression exercises are in{" "}
            <a className="text-link" href="https://github.com/Erezhep/ML-Projects">ML-Projects on GitHub</a>.
          </p>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <div className="row-head">
                  <h3>{e.role}</h3>
                  <span className="dates">{e.dates}</span>
                </div>
                <p className="meta">{e.place}, {e.where}</p>
                <ul className="points">
                  {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.title}>
                <div className="row-head">
                  <h3>{e.title}</h3>
                  <span className="dates">{e.dates}</span>
                </div>
                <p className="meta">{e.place}</p>
                <p className="project-text">{e.note}</p>
              </li>
            ))}
          </ol>
          <ul className="plain-list">
            {recognition.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="contact-line">
            The quickest way to reach me is email:
          </p>
          <a className="contact-email" href={links.email}>bekaryserezep05@gmail.com</a>
          <ul className="hero-links">
            <li><a href={links.telegram}>Telegram</a></li>
            <li><a href={links.linkedin}>LinkedIn</a></li>
            <li><a href={links.github}>GitHub</a></li>
          </ul>
        </Section>
      </main>

      <footer className="footer">© 2026 Bekarys Erezhep</footer>
    </>
  );
}
