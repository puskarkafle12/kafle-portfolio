import { useEffect, useRef, useState } from "react";
import { GITHUB_URL, LINKEDIN_URL, RESUME_FILENAME } from "@/config/site.js";
import {
  featuredProjects,
  quickContactItems,
  timelineData,
} from "@/data/portfolioContent.js";

const resumeUrl = () => `${import.meta.env.BASE_URL}${RESUME_FILENAME}`;

const scholar = "https://scholar.google.com/citations?hl=en&user=dfyvng4AAAAJ";
const citation = (id) =>
  scholar + "&view_op=view_citation&citation_for_view=dfyvng4AAAAJ:" + id;

const pipeline = [
  ["EventBridge", "A scheduled event or manual request starts the analysis."],
  [
    "AWS Lambda",
    "Lambda collects EMR configuration, step history, CloudWatch activity and pricing. Incremental runs resume from a checkpoint.",
  ],
  [
    "Amazon S3",
    "Completed records are deduplicated and partitioned. Separate checkpoints track pending and failed work.",
  ],
  [
    "Microsoft Fabric",
    "A OneLake shortcut exposes the S3 output. A scheduled pipeline runs a notebook to validate records and load the lakehouse.",
  ],
  [
    "Fabric Data Agent",
    "The agent queries curated lakehouse records for cluster-specific questions.",
  ],
];
const routes = [
  [
    "Why did spend rise?",
    "Cost and spend",
    "Checks pricing, runtime and cost findings in the curated cluster records.",
  ],
  [
    "Was the cluster idle?",
    "Cluster operations",
    "Examines job steps and utilization to explain how much of the runtime involved useful work.",
  ],
  [
    "How could we reduce spend?",
    "Cost, operations and optimization",
    "Combines financial and operational findings so the optimization specialist can suggest sizing, scaling or termination changes.",
  ],
  [
    "How does EMR scaling work?",
    "Official AWS documentation",
    "Routes general AWS service questions to official documentation.",
  ],
];
function Explorer() {
  const [mode, setMode] = useState("Agent routing");
  const [step, setStep] = useState(0);
  const [question, setQuestion] = useState(0);
  const routing = mode === "Agent routing";
  const route = routes[question];
  return (
    <aside
      className="console arch"
      id="architecture"
      aria-label="Interactive FinOps architecture"
    >
      <h3>FinOps architecture</h3>
      <div className="switches">
        {["Agent routing", "Data pipeline"].map((label) => (
          <button
            key={label}
            aria-pressed={mode === label}
            onClick={() => setMode(label)}
          >
            {label}
          </button>
        ))}
      </div>
      {routing ? (
        <>
          <label htmlFor="route-question">Try a question</label>
          <select
            id="route-question"
            value={question}
            onChange={(e) => setQuestion(Number(e.target.value))}
          >
            {routes.map(([label], i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
          <div className="flow" aria-live="polite">
            <div>GitHub Copilot agent</div>
            <i aria-hidden="true">↓</i>
            <div>
              {question === 3
                ? "AWS knowledge lookup"
                : "Fabric Data Agent · Lakehouse"}
            </div>
            <i aria-hidden="true">↓</i>
            <strong>{route[1]}</strong>
            <p>{route[2]}</p>
          </div>
        </>
      ) : (
        <>
          <div className="chain">
            {pipeline.map(([label], i) => (
              <button
                key={label}
                onClick={() => setStep(i)}
                aria-pressed={step === i}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {label}
              </button>
            ))}
          </div>
          <div className="map-info" aria-live="polite">
            <strong>{pipeline[step][0]}</strong>
            <p>{pipeline[step][1]}</p>
          </div>
          <button onClick={() => setStep((step + 1) % pipeline.length)}>
            Next component →
          </button>
        </>
      )}
    </aside>
  );
}
const highlights = [
  [
    "Soil",
    "soil-models",
    "Soil carbon from field spectra",
    "R² 0.94",
    "Reported MobileNet evaluation",
  ],
  [
    "Language",
    "language-models",
    "Can language models extrapolate rules?",
    "OOD",
    "Out-of-distribution prompts",
  ],
  [
    "Wearables",
    "wearable-sensing",
    "Stress prediction from wearable signals",
    "Seq2Seq",
    "Sequence-to-sequence modeling",
  ],
];
function ResearchPreview() {
  const [selected, setSelected] = useState(0);
  const [, id, title, mark, caption] = highlights[selected];
  return (
    <aside className="research-preview" aria-label="Featured research">
      <small>Featured research</small>
      <div className="preview-options">
        {highlights.map(([label], i) => (
          <button
            key={label}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" key={id} className="preview-content">
        <div className="research-print">
          <strong>{mark}</strong>
          <span>{caption}</span>
        </div>
        <h3>{title}</h3>
        <a href={"#" + id}>View research ↓</a>
      </div>
    </aside>
  );
}
function Research() {
  return (
    <section id="research">
      <small>02 / Academic work</small>
      <h2>Research</h2>
      <a href={scholar}>Google Scholar profile ↗</a>
      <article id="soil-models">
        <small>
          Prairie View A&amp;M University · Ongoing graduate research
        </small>
        <h3>Predicting soil carbon and nitrogen from field spectra</h3>
        <p>
          I compare lightweight neural networks with statistical models using
          group-aware validation. My MobileNet evaluation reached R² of 0.94.
          I’m also testing a custom CNN with conventional and diffusion-based
          augmentation.
        </p>
      </article>
      <article id="language-models">
        <small>Texas Tech University · Group report on SSRN</small>
        <h3>
          Rule Extrapolation in Language Models: A Study of Compositional
          Generalization on OOD Prompts
        </h3>
        <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5968414">
          Read on SSRN ↗
        </a>{" "}
        <a href="https://doi.org/10.2139/ssrn.5968414">DOI ↗</a>{" "}
        <a href={citation("u5HHmVD_uO8C")}>Scholar entry ↗</a>
      </article>
      <article id="wearable-sensing">
        <small>Unpublished manuscript</small>
        <h3>
          Sequence-to-Sequence Modeling for Stress Prediction from Multimodal
          Wearable Physiological Signals
        </h3>
        <p>With Liyuan Gao and Victor S. Sheng</p>
        <a href={citation("u-x6o8ySG0sC")}>Scholar entry ↗</a>{" "}
        <a href={featuredProjects[1].link}>Project code ↗</a>
      </article>
    </section>
  );
}
const sections = ["Work", "Research", "Experience", "Contact"];

function useReadingPosition() {
  const [current, setCurrent] = useState("");
  const headerRef = useRef(null);
  useEffect(() => {
    const header = headerRef.current;
    const targets = sections.map((name) =>
      document.getElementById(name.toLowerCase()),
    );
    let frame = 0;
    function measure() {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
      const threshold =
        header.offsetHeight + Math.min(140, window.innerHeight * 0.18);
      const section = targets
        .filter(
          (target) => target && target.getBoundingClientRect().top <= threshold,
        )
        .pop();
      setCurrent(progress >= 0.999 ? "contact" : section?.id || "");
      header.style.setProperty("--read-progress", String(progress));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector("main"));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return { current, headerRef };
}

export default function App() {
  const { current, headerRef } = useReadingPosition();
  const [open, menu] = useState(false),
    [filter, set] = useState("All"),
    [dark, toggle] = useState(false);
  return (
    <div className={dark ? "page dark" : "page"} id="top">
      <header
        ref={headerRef}
        onKeyDown={(e) => {
          if (e.key === "Escape") menu(false);
        }}
      >
        <a href="#top" className="brand">
          PK<span>.</span>
        </a>
        <button
          className="menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => menu(!open)}
        >
          {open
            ? "Close"
            : sections.find((name) => name.toLowerCase() === current) ||
              "Menu"}{" "}
          <span aria-hidden="true">⌄</span>
        </button>
        <nav className={open ? "show" : ""} onClick={() => menu(false)}>
          {sections.map((x) => (
            <a
              key={x}
              aria-current={
                current === x.toLowerCase() ? "location" : undefined
              }
              href={"#" + x.toLowerCase()}
            >
              {x}
            </a>
          ))}
        </nav>
        <button onClick={() => toggle(!dark)}>
          {dark ? "Light" : "Dark"} mode
        </button>
      </header>
      <main>
        <section className="hero" data-enter>
          <div>
            <small>Prairie View, Texas / Graduate researcher</small>
            <h1>Puskar Kafle</h1>
            <h2>
              Agentic AI <em>&amp; data engineering</em>
            </h2>
            <p>
              I build AI agents that answer questions using data engineers can
              verify. At ETS, I built a multi-agent system to explain AWS
              spending and identify idle compute.
            </p>
            <a className="cta" href="#ets-experience">
              See my work at ETS ↓
            </a>{" "}
            <a download href={resumeUrl()}>
              Download résumé ↓
            </a>
          </div>
          <ResearchPreview />
        </section>
        <section id="work">
          <small>01 / Engineering</small>
          <h2>Selected work</h2>
          {["All", "Agentic AI", "Machine learning", "Automation"].map((x) => (
            <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
              {x}
            </button>
          ))}
          {featuredProjects.map((p, i) => {
            const category = [
              "Agentic AI",
              "Machine learning",
              "Machine learning",
              "Automation",
              "Machine learning",
            ][i];
            return filter === "All" || filter === category ? (
              <details key={p.title} open={i === 0}>
                <summary>
                  {i ? p.title : "Multi-agent FinOps platform at ETS"}
                </summary>
                <p>
                  {i
                    ? p.summary
                    : "Engineers needed to know why a cluster was expensive. I built the collection pipeline, routed questions to specialized agents and checked their answers against the underlying records. The system connects AWS telemetry to Microsoft Fabric, Amazon Bedrock and MCP."}
                </p>
                <small>{p.tech}</small>
                <p>
                  <a href={p.link || (i ? "#research" : "#architecture")}>
                    {p.link
                      ? "View repository ↗"
                      : i
                        ? "See research ↓"
                        : "Explore the architecture ↓"}
                  </a>
                </p>
              </details>
            ) : null;
          })}
        </section>
        <Research />
        <section id="experience">
          <small>03 / Background</small>
          <h2>Experience and education</h2>
          {timelineData.map((e) =>
            e.org === "Educational Testing Service (ETS)" ? (
              <article
                key={e.org}
                id="ets-experience"
                className="ets-experience"
              >
                <div>
                  <small>Global Data &amp; Analytics · Summer 2026</small>
                  <h3>
                    <a
                      href="https://www.ets.org/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Educational Testing Service official website (opens in a new tab)"
                    >
                      {e.org} ↗
                    </a>
                  </h3>
                  <strong>{e.title}</strong>
                  <p>
                    When engineers reviewed an Amazon EMR cluster, they had to
                    piece together what ran, how long it ran, and what it cost.
                    During my internship, I built a FinOps agent that let them
                    ask those questions in plain language.
                  </p>
                  <p>
                    I built the AWS collection workflow in Lambda to combine EMR
                    job history, CloudWatch activity, and pricing. Long runs saved
                    checkpoints in S3 so processing could resume. I tracked failed
                    runs separately to keep incomplete records out of the analysis.
                  </p>
                  <p>
                    I connected AWS activity and pricing records to a Microsoft
                    Fabric lakehouse and built routing for three specialists
                    covering spend, cluster operations, and optimization.
                  </p>
                  <p>
                    To test the agents, I asked the same question several ways
                    and checked the answers against the source records. I used
                    those results to refine retrieval, then demonstrated the
                    system to engineers and leadership.
                  </p>
                </div>
                <Explorer />
              </article>
            ) : (
              <details key={e.org}>
                <summary>
                  {e.org}
                  <small>
                    {e.title} · {e.date}
                  </small>
                </summary>
                {e.bullets.map((b) => (
                  <p key={b}>{b}</p>
                ))}
                <small>{e.stack}</small>
              </details>
            ),
          )}
        </section>
        <section id="contact">
          <small>04 / Contact</small>
          <h2>Get in touch</h2>
          {quickContactItems.map((x) => (
            <a key={x.id} href={x.href}>
              {x.value} ↗
            </a>
          ))}
          <a href={GITHUB_URL}>GitHub ↗</a>
          <a href={LINKEDIN_URL}>LinkedIn ↗</a>
        </section>
      </main>
      <footer>
        © Puskar Kafle <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
