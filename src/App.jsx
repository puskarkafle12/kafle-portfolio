import { useEffect, useState } from "react";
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
const stages = [
  [
    "Collect",
    "AWS",
    "Lambda combines EMR job history, CloudWatch activity and pricing. Long runs resume from checkpoints in S3.",
  ],
  [
    "Validate",
    "Fabric",
    "PySpark checks the records in Microsoft Fabric. Failed runs stay separate so agents only query validated results.",
  ],
  [
    "Route",
    "Agents",
    "An orchestrator routes questions about cost and utilization to specialist agents with access to curated data.",
  ],
  [
    "Evaluate",
    "Evidence",
    "I tested different ways of asking the same question and checked answers against source records to catch unsupported recommendations.",
  ],
];
function Explorer() {
  const [step, set] = useState(2);
  return (
    <div className="console">
      <div className="bar">
        ETS / FinOps agent <span>Architecture</span>
      </div>
      <svg viewBox="0 0 480 195" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => {
          const y = 12 + i * 3.9;
          return (
            <path
              key={i}
              d={`M0 ${y} C110 ${y},125 ${190 - y},240 98 S370 ${y + 60 * Math.sin(i / 9 + step)},480 ${y}`}
              stroke={i % 6 ? "#a2e5bd" : "#dbff57"}
              fill="none"
              opacity={0.3 + i / 75}
            />
          );
        })}
        <circle cx="240" cy="98" r="9" fill="#dbff57" />
      </svg>
      <div
        className="steps"
        role="group"
        aria-label="Explore the agent workflow"
      >
        {stages.map(([title], i) => (
          <button key={title} aria-pressed={step === i} onClick={() => set(i)}>
            0{i + 1}
            <br />
            {title}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="explain">
        <h3>{stages[step][1]}</h3>
        {stages[step][2]}
      </div>
      <button className="next" onClick={() => set((step + 1) % 4)}>
        Next stage →
      </button>
    </div>
  );
}
function Research() {
  return (
    <section id="research">
      <small>02 / Academic work</small>
      <h2>Research</h2>
      <a href={scholar}>Google Scholar profile ↗</a>
      <article>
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
      <article>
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
      <article>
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
export default function App() {
  const [open, menu] = useState(false),
    [filter, set] = useState("All"),
    [dark, toggle] = useState(() => localStorage.getItem("theme") === "dark");
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <div className={dark ? "page dark" : "page"} id="top">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") menu(false);
        }}
      >
        <a href="#top" className="brand">
          PK<span>.</span>
        </a>
        <button
          className="menu"
          aria-expanded={open}
          onClick={() => menu(!open)}
        >
          Menu
        </button>
        <nav className={open ? "show" : ""} onClick={() => menu(false)}>
          {["Work", "Research", "Experience", "Contact"].map((x) => (
            <a key={x} href={"#" + x.toLowerCase()}>
              {x}
            </a>
          ))}
          <a href="/blog/">Writing</a>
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
            <a className="cta" href="#work">
              View work ↓
            </a>{" "}
            <a download href={resumeUrl()}>
              Download résumé ↓
            </a>
          </div>
          <Explorer />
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
                  <a href={p.link || (i ? "#research" : "#top")}>
                    {p.link
                      ? "View repository ↗"
                      : i
                        ? "See research ↓"
                        : "Explore the architecture ↑"}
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
          {timelineData.map((e, i) => (
            <details key={e.org}>
              <summary>
                {e.org}
                <small>
                  {e.title} · {e.date}
                </small>
              </summary>
              {(i === 0
                ? [
                    "I built and evaluated the FinOps agent during my remote internship with Global Data & Analytics.",
                    e.bullets[3],
                  ]
                : e.bullets
              ).map((b) => (
                <p key={b}>{b}</p>
              ))}
              <small>{e.stack}</small>
            </details>
          ))}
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
