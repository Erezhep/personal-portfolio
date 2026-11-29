import "./App.css";
import profileImage from "./assets/profile.jpg";
import segmentationImage from "./assets/segmentation.jpg";
import fllImage from "./assets/fll-schedule.jpg";
import houseImg from "./assets/projects/house.jpg";
import medicalImg from "./assets/projects/medical.jpg";
import heartImg from "./assets/projects/heart.jpg";
import titanicImg from "./assets/projects/titanic.jpg";
import mnistImg from "./assets/projects/mnist.jpg";
import svmImg from "./assets/projects/svm.jpg";
import irisImg from "./assets/projects/iris.jpg";


const links = {
  email: "mailto:bekaryserezep05@gmail.com",
  github: "https://github.com/Erezhep",
  linkedin: "https://www.linkedin.com/in/bekarys-askaruly-b21786267",
  telegram: "https://t.me/Bekarys_Askaruly",
  cv: "/CV_Bekarys_Erezhep.pdf",
  cvRu: "/CV_Bekarys_Erezhep_RU.pdf",
};

const projects = [
  {
    title: "Building segmentation from satellite imagery",
    meta: "2026, bachelor's thesis",
    stack: "PyTorch, segmentation_models_pytorch, Albumentations, Streamlit",
    figure: {
      src: segmentationImage,
      alt: "Three panels: a satellite image of an industrial area, the true building mask in white on black, and the model's predicted buildings highlighted in orange over the same image",
      caption: "Left to right: satellite image, true building mask, model prediction (orange).",
      width: 1592,
      height: 520,
    },
    text: [
      "Finds every building in a satellite image, pixel by pixel. I used the Massachusetts Buildings dataset, cut the 1500×1500 images into 256×256 patches with augmentation, and built a hybrid model: a pretrained ResNet encoder, the ASPP block from DeepLabV3+ and a U-Net-style decoder.",
      "After 50 epochs the model reaches IoU 0.66 and Dice 0.79 on the validation set. A small Streamlit app runs the model on new images.",
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/Erezhep/satellite-image-segmentation" }],
  },
  {
    title: "Hospital readmission prediction",
    meta: "2026, master's course project, team of three",
    stack: "Python, scikit-learn, Streamlit, Git",
    text: [
      "Predicts whether a diabetic patient returns to hospital within 30 days, using the UCI Diabetes 130-US Hospitals dataset with more than 100,000 hospital encounters.",
      "We cleaned and encoded the data, handled the class imbalance and compared several models, building the pipeline step by step through branches and pull requests. The result runs as a Streamlit app.",
    ],
    links: [],
  },
  {
    title: "FLL schedule optimizer",
    meta: "2025",
    stack: "Python, Flask, Pandas, Bootstrap",
    figure: {
      src: fllImage,
      width: 1344,
      height: 984,
      alt: "The app's result page: a schedule table for project judging, split into Day 1 and Day 2, with time slots and team names in two rooms",
      caption: "A real result page: the schedule the app built from a sample Excel file of 25 teams.",
    },
    text: [
      "A web app for FIRST LEGO League organisers: it turns team data from an Excel file into a competition schedule, with constraint handling and conflict resolution, and exports the result.",
    ],
    links: [
      { label: "Live demo", href: "https://beka2005.pythonanywhere.com/" },
      { label: "Code on GitHub", href: "https://github.com/Erezhep/fll-schedule-optimizer" },
    ],
  },
  {
    title: "Decision support for venture investors",
    meta: "2026–2028, master's thesis, in progress",
    stack: "Python, scikit-learn, Monte Carlo simulation",
    pipeline: [
      { step: "Startup data", note: "funding rounds, sector, investors, exits" },
      { step: "ML model", note: "chance of reaching the next round" },
      { step: "Monte Carlo", note: "thousands of simulated portfolios" },
      { step: "Risk picture", note: "range of returns, VaR, CVaR" },
    ],
    links: [],
    text: [
      "An investor usually sees one average expected return. My thesis combines machine learning estimates of how likely a startup is to reach its next funding round with Monte Carlo simulation of a whole portfolio, to show the full range of outcomes and the risk of loss (VaR, CVaR).",
    ],
  },
];


const smallProjects = [
  {
    title: "House price prediction",
    img: houseImg,
    alt: "Scatter plot of predicted against actual house prices, points close to the diagonal line",
    text: "Linear, polynomial and Ridge regression on 545 houses, with EDA and feature engineering. Ridge keeps the error at about 17% (MAPE).",
    stack: "scikit-learn, Pandas",
    href: "https://github.com/Erezhep/house-price-prediction",
  },
  {
    title: "Medical cost prediction",
    img: medicalImg,
    alt: "Scatter plot of insurance charges against age, showing three separate bands of patients",
    text: "Predicts insurance charges. Plain linear regression gives R² 0.77; a pipeline with degree-2 polynomial features, scaling and Ridge raises it to 0.86 and cuts the mean error to $2,787.",
    stack: "scikit-learn, Seaborn",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/02-Medical-Cost-Prediction",
  },
  {
    title: "Titanic survival: one tree against ensembles",
    img: titanicImg,
    alt: "Decision tree diagram splitting Titanic passengers by sex, class and age",
    text: "The same data with four models: decision tree 79.9%, random forest 78.8%, XGBoost 81.6%, stacking 80% accuracy.",
    stack: "scikit-learn, XGBoost",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/05-Decision-Tree-Titanic",
  },
  {
    title: "Heart disease prediction",
    img: heartImg,
    alt: "Confusion matrix and ROC curve of the heart disease classifier",
    text: "Logistic regression on clinical data, checked with a confusion matrix and ROC curve: 90% accuracy, F1 0.91.",
    stack: "scikit-learn",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/03-Heart-Disease-Prediction",
  },
  {
    title: "Handwritten digits with a CNN",
    img: mnistImg,
    alt: "A handwritten digit 7 from the MNIST test set that the model classified correctly",
    text: "A small convolutional network on MNIST: 99.0% accuracy on the 10,000 test images.",
    stack: "Keras, CNN",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/01-MNIST-Digit-Classification",
  },
  {
    title: "SVM kernels and sleep disorders",
    img: svmImg,
    alt: "3D plot showing how a kernel lifts two mixed classes so a plane can separate them",
    text: "Visual experiments with how kernels separate data that a straight line can't, then an SVM for sleep disorders: 84% accuracy with default settings, 89% after tuning C and gamma.",
    stack: "scikit-learn, Matplotlib",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/07-SVM-Sleep-Disorder",
  },
  {
    title: "Iris classification with k-NN",
    img: irisImg,
    alt: "Scatter plot of iris flowers by sepal length and width, coloured by species",
    text: "k-nearest neighbours on the Iris dataset, with a check of how the number of neighbours changes accuracy.",
    stack: "scikit-learn",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/04-KNN-Classifier-Iris-Data",
  },
  {
    title: "SMS spam filter",
    img: null,
    text: "Naive Bayes on 5,500 SMS messages: 98.4% accuracy, and it catches 89% of spam with almost no false alarms.",
    stack: "scikit-learn, NLP",
    href: "https://github.com/Erezhep/ML-Projects/tree/main/06-Naive-Bayes-SMS-Spam",
  },
];

const experience = [
  {
    role: "Researcher (master's thesis)",
    place: "Astana IT University",
    where: "Astana",
    dates: "Sep 2026 – present",
    points: [
      "Building a decision support model for venture investors: machine learning estimates of startup progression combined with Monte Carlo portfolio simulation. Supervisor: A. Kuatbayeva, PhD.",
    ],
  },
  {
    role: "Machine learning intern",
    place: "ITechResearch, Astana Hub",
    where: "Remote",
    dates: "Jan – May 2026",
    points: [
      "Built a language detection model for email text, so the language of each message is identified automatically across hundreds to thousands of emails instead of by hand.",
      "Trained and evaluated classification, regression and ensemble models in scikit-learn and PyTorch within the 390-hour Tech Orda program.",
      "Prepared image datasets for computer vision tasks and automated preprocessing in Python.",
    ],
  },
  {
    role: "Mathematics teacher, part-time",
    place: "Aiplus",
    where: "Astana",
    dates: "Nov 2024 – present",
    points: [
      "Teach mathematics to groups of school students and prepare them for the NIS, UNT and BIL entrance exams.",
      "Run regular short tests on past topics and give students feedback on their mistakes.",
    ],
  },
  {
    role: "IT support intern",
    place: "Kumkol, KazMunayGas",
    where: "Kazakhstan",
    dates: "Apr – Jun 2024",
    points: ["Provided technical support to company employees."],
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
];

const certificates = [
  { name: "Machine Learning, 390 hours", by: "Tech Orda program at ITechResearch, Astana Hub", year: "2026" },
  { name: "The Bits and Bytes of Networking", by: "Google, Coursera", year: "2024" },
  { name: "Django backend development", by: "Udemy", year: "2024" },
  { name: "Python Advanced", by: "Stepik", year: "2023" },
];

const skills = [
  { group: "Machine learning", items: "PyTorch, scikit-learn, CNNs (U-Net, DeepLabV3+), image segmentation, feature engineering, model evaluation" },
  { group: "Data", items: "Python, SQL, PostgreSQL, Pandas, NumPy, Excel" },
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
              Machine learning engineer in Astana. I work on computer vision, text
              and tabular data in PyTorch and scikit-learn, from raw data to a
              model someone can actually use.
            </p>
            <p className="intro">
              Master's student and researcher in Applied AI at Astana IT
              University. Before that: a degree in Information Technology, an ML
              internship at ITechResearch, and two years of teaching mathematics,
              which I still do part-time.
            </p>
            <p className="status">Looking for a junior ML or data role in Astana or remote.</p>
            <ul className="hero-links">
              <li><a href={links.email}>Email</a></li>
              <li><a href={links.github}>GitHub</a></li>
              <li><a href={links.linkedin}>LinkedIn</a></li>
              <li><a href={links.telegram}>Telegram</a></li>
              <li><a href={links.cv} download>CV in English (PDF)</a></li>
              <li><a href={links.cvRu} download lang="ru" hrefLang="ru">Резюме на русском (PDF)</a></li>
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
                {p.figure && (
                  <figure className="project-figure">
                    <img src={p.figure.src} alt={p.figure.alt} width={p.figure.width} height={p.figure.height} loading="lazy" />
                    <figcaption>{p.figure.caption}</figcaption>
                  </figure>
                )}
                {p.pipeline && (
                  <figure className="pipeline">
                    <ol>
                      {p.pipeline.map((st) => (
                        <li key={st.step}>
                          <strong>{st.step}</strong>
                          <span>{st.note}</span>
                        </li>
                      ))}
                    </ol>
                    <figcaption>How the model is planned to work. It is in development.</figcaption>
                  </figure>
                )}
                {p.text.map((t, i) => (
                  <p className="project-text" key={i}>{t}</p>
                ))}
                <p className="stack">{p.stack}</p>
                {p.links.length > 0 && (
                  <ul className="project-links">
                    {p.links.map((l) => (
                      <li key={l.href}><a className="text-link" href={l.href}>{l.label}</a></li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
          <h3 className="sub-title">Smaller projects</h3>
          <p className="intro">Exercises from my ML training, each on a different algorithm. All code is on GitHub.</p>
          <ul className="cards">
            {smallProjects.map((c) => (
              <li className="card" key={c.title}>
                <a className="card-link" href={c.href}>
                  {c.img && (
                    <img src={c.img} alt={c.alt} width="960" height="720" loading="lazy" />
                  )}
                  <h4>{c.title}</h4>
                </a>
                <p>{c.text}</p>
                <p className="stack">{c.stack}</p>
              </li>
            ))}
          </ul>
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
          <h3 className="sub-title small">Certificates</h3>
          <ul className="certs">
            {certificates.map((c) => (
              <li key={c.name}>
                <span className="cert-name">{c.name}</span>
                <span className="cert-by">{c.by}</span>
                <span className="dates">{c.year}</span>
              </li>
            ))}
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
