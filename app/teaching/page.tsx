import type { Metadata } from "next";
import Link from "next/link";
import { TeachingVisual } from "@/components/TeachingVisual";
import { courseArchiveCards } from "@/data/teaching-archive";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Teaching",
  description:
    "Teaching by Laurent Najman: Khalifa University course websites, teaching references, and archived course resources.",
  alternates: {
    canonical: absoluteUrl("/teaching/"),
  },
};

const khalifaCourseTerms = [
  {
    term: "Fall 2026",
    courses: [
      {
        code: "MATH 346",
        title: "Mathematical and Statistical Software",
        href: "https://lnajman.github.io/math346/",
      },
    ],
  },
  {
    term: "Spring 2027",
    courses: [
      {
        code: "MATH 435",
        title: "Mathematical Imaging",
        href: "https://lnajman.github.io/math435-mathematical-imaging/",
      },
      {
        code: "MATH 318",
        title: "Statistical Learning",
        href: "https://lnajman.github.io/math318/",
      },
    ],
  },
];

const teachingAreas = [
  {
    accent: "mathematics",
    title: "Discrete mathematics",
    description:
      "Graphs, trees, hierarchies, topology of discrete structures, and algorithmic foundations used in image analysis and data science.",
  },
  {
    accent: "computer-science",
    title: "Computer science",
    description:
      "Engineering and Master-level courses including operating systems, compilers, algorithms, and practical programming foundations.",
  },
  {
    accent: "morphology",
    title: "Image processing and morphology",
    description:
      "Mathematical morphology, connected operators, segmentation, filtering, shape analysis, and graph-based models for visual data.",
  },
  {
    accent: "ai",
    title: "Artificial intelligence",
    description:
      "AI and deep learning courses connected to computer vision, feature spaces, interpretability, and data-driven image analysis.",
  },
  {
    accent: "signal",
    title: "Signal processing",
    description:
      "Signal and image processing courses for engineering students, with links to biomedical imaging and visual data analysis.",
  },
  {
    accent: "supervision",
    title: "Research supervision",
    description:
      "Project, Master, PhD, and HDR supervision across mathematical morphology, graph methods, topology, and applied imaging.",
  },
];

const teachingFacts = [
  {
    label: "Typical load",
    value: "about 300 h/year",
    detail: "Engineering and Master-level teaching.",
  },
  {
    label: "Course shape",
    value: "theory + labs",
    detail: "Lectures, algorithmic foundations, exercises, and practical sessions.",
  },
  {
    label: "Archive",
    value: "course material",
    detail: "Slides, practical sessions, notebooks, and older project briefs.",
  },
];

const books = [
  {
    title: "Systèmes d'exploitation - Synthèse de cours & exercices corrigés",
    detail:
      "with Bart Lamiroy and Hugues Talbot, Pearson Education France, 2006",
    description:
      "A compact course-and-exercises book for operating-system foundations, connected to the long-running computer-science teaching at ESIEE.",
    cover: "/archive/operating-systems-book.jpg",
    alt: "Systèmes d'exploitation book cover",
    links: [
      {
        label: "HAL",
        href: "https://hal.science/hal-00622092v1",
      },
    ],
  },
  {
    title: "Mathematical Morphology: from theory to applications",
    detail: "with Hugues Talbot, ISTE-Wiley, 2010",
    description:
      "A reference volume for morphology courses, from operators and connected filters to applications in image analysis.",
    cover: "/archive/mathematical-morphology-book.jpg",
    alt: "Mathematical Morphology from theory to applications book cover",
    links: [
      {
        label: "HAL",
        href: "https://hal.science/hal-00622479v1",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1002/9781118600788",
      },
    ],
  },
  {
    title: "Modern Approaches to Discrete Curvature",
    detail: "with Pascal Romon, Springer, 2017",
    description:
      "A modern reference for discrete geometric ideas that support teaching around graphs, meshes, surfaces, and geometric computing.",
    cover: "/archive/discrete-curvature-book.jpg",
    alt: "Modern Approaches to Discrete Curvature book cover",
    links: [
      {
        label: "HAL",
        href: "https://hal.science/hal-01597556v1",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1007/978-3-319-58002-9",
      },
    ],
  },
];

export default function TeachingPage() {
  return (
    <main>
      <header className="site-header">
        <Link className="site-name" href="/">
          Laurent Najman
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <Link href="/">Home</Link>
          <Link href="/research">Research</Link>
          <Link href="/software">Software</Link>
          <Link href="/supervision">Supervision</Link>
          <Link href="/publications">Publications</Link>
          <Link href="/teaching" aria-current="page">
            Teaching
          </Link>
          <Link href="/bio">Bio / CV</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>

      <section className="page-hero section-shell teaching-hero">
        <div>
          <p className="eyebrow">Teaching</p>
          <h1>Courses and supervision</h1>
          <p>
            I teach mathematics at Khalifa University. My teaching also spans
            computer science, mathematical morphology, image and signal
            processing, and artificial intelligence.
          </p>
          <a className="text-link" href="#khalifa-courses">
            Khalifa University course websites
          </a>
        </div>
        <aside className="teaching-overview-panel" aria-label="Teaching overview">
          <TeachingVisual />
          <dl className="teaching-facts">
            {teachingFacts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  <strong>{fact.value}</strong>
                  <span>{fact.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section
        aria-labelledby="khalifa-courses-title"
        className="section-shell cv-section"
        id="khalifa-courses"
      >
        <div className="section-heading">
          <h2 id="khalifa-courses-title">Khalifa University courses</h2>
        </div>
        {khalifaCourseTerms.map(({ term, courses }) => (
          <div className="teaching-term" key={term}>
            <h3>{term}</h3>
            <ul className="course-material-list">
              {courses.map(({ code, title, href }) => (
                <li key={code}>
                  <a className="course-material-card" href={href}>
                    <span>{code}</span>
                    <strong>{title}</strong>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section-shell cv-section">
        <div className="section-heading">
          <p className="eyebrow">Areas</p>
          <h2>Teaching themes</h2>
        </div>
        <div className="theme-grid teaching-theme-grid">
          {teachingAreas.map((area) => (
            <article
              className="teaching-theme-card"
              data-teaching-area={area.accent}
              key={area.title}
            >
              <span className="teaching-theme-mark" aria-hidden="true">
                {area.accent === "ai" ? (
                  <svg
                    className="teaching-theme-network"
                    viewBox="0 0 44 44"
                    focusable="false"
                  >
                    <g className="network-lines">
                      <path d="M10 12 L22 16 L34 10" />
                      <path d="M10 12 L22 28 L34 22" />
                      <path d="M10 22 L22 16 L34 22" />
                      <path d="M10 22 L22 28 L34 34" />
                      <path d="M10 32 L22 16 L34 10" />
                      <path d="M10 32 L22 28 L34 34" />
                    </g>
                    <g className="network-nodes">
                      <circle cx="10" cy="12" r="3" />
                      <circle cx="10" cy="22" r="3" />
                      <circle cx="10" cy="32" r="3" />
                      <circle cx="22" cy="16" r="3.2" />
                      <circle cx="22" cy="28" r="3.2" />
                      <circle cx="34" cy="10" r="3" />
                      <circle cx="34" cy="22" r="3" />
                      <circle cx="34" cy="34" r="3" />
                    </g>
                  </svg>
                ) : null}
              </span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell cv-section">
        <div className="section-heading">
          <p className="eyebrow">Books</p>
          <h2>Teaching references</h2>
        </div>
        <ul className="book-list teaching-book-list">
          {books.map((book) => (
            <li key={book.title}>
              <img src={book.cover} alt={book.alt} />
              <div>
                <strong>{book.title}</strong>
                <span>{book.detail}</span>
                <p>{book.description}</p>
                <div className="book-resource-links">
                  {book.links.map((link) => (
                    <a href={link.href} key={link.href}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-shell cv-section">
        <div className="section-heading">
          <p className="eyebrow">Archive</p>
          <h2>Course resources from the previous site</h2>
        </div>
        <div className="course-archive-grid">
          {courseArchiveCards.map((course) => (
            <article
              className="course-archive-card"
              id={`legacy-${course.slug}`}
              key={course.title}
            >
              <span className="archive-label">{course.label}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <ul className="course-topic-list">
                {course.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <div className="course-link-list">
                {course.links.map((link) => (
                  <a href={link.href} key={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
