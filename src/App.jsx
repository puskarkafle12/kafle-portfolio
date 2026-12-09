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
      <article id="drought-forecasting">
        <small>Prairie View A&amp;M University · Thesis research</small>
        <h3>
          Drought warnings under delayed weather data and geographic shift
        </h3>
        <p>
          I’m studying rapid drought worsening across Texas county-week records
          using U.S. Drought Monitor severity and NASA POWER weather inputs. The
          current panel covers 254 counties from 2000 through 2025.
        </p>
        <p>
          My experiments test how weather-data age and transfer to unseen
          western counties affect warning quality, calibration, and false
          positives. I use blocked time and geographic evaluation, persistence
          and logistic baselines, boosted trees, ordinal losses, and uncertainty
          intervals.
        </p>
        <small>
          Exploratory thesis evidence · 171 model/configuration evaluations · 5
          integrity tests passed
        </small>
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
function TimelineEntry({ e }) {
  return (
    <details>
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
  );
}

const sections = ["Work", "Research", "Experience", "Education", "Contact"];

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
    [filter, set] = useState("All");
  return (
    <div className="page" id="top">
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
          <aside className="hero-note" aria-labelledby="profile-note">
            <div className="profile-card">
              <div className="profile-card-top">
                <small>Profile / 01</small>
                <span>AI · DATA · RESEARCH</span>
              </div>
              <h3 id="profile-note">
                I build systems that make AI <em>accountable.</em>
              </h3>
              <p className="profile-summary">
                I connect data pipelines, models, and decisions so complex work
                can be inspected and improved.
              </p>
              <div className="hero-principles">
                <div>
                  <span>01</span>
                  <strong>Agentic AI</strong>
                  <p>Grounded multi-agent workflows.</p>
                </div>
                <div>
                  <span>02</span>
                  <strong>Data engineering</strong>
                  <p>Cloud pipelines, ETL, and lakehouses.</p>
                </div>
                <div>
                  <span>03</span>
                  <strong>Research</strong>
                  <p>Lightweight models and careful evaluation.</p>
                </div>
              </div>
              <a className="profile-link" href="#experience">
                View experience <span>↘</span>
              </a>
            </div>
          </aside>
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
                  <a href={p.link || (i ? "#research" : "#ets-experience")}>
                    {p.link
                      ? "View repository ↗"
                      : i
                        ? "See research ↓"
                        : "See ETS experience ↓"}
                  </a>
                </p>
              </details>
            ) : null;
          })}
        </section>
        <Research />
        <section id="experience">
          <small>03 / Background</small>
          <h2>Experience</h2>
          <div
            className="employer-links"
            role="group"
            aria-label="Visit organizations"
          >
            {timelineData
              .flatMap((entry) => entry.websites ?? [])
              .map(([label, url]) => (
                <a key={url} href={url} target="_blank" rel="noreferrer">
                  {label} ↗
                </a>
              ))}
          </div>
          {timelineData
            .filter((e) => e.type === "work")
            .map((e) =>
              e.org === "Educational Testing Service (ETS)" ? (
                <details key={e.org} id="ets-experience">
                  <summary>
                    {e.org}
                    <small>
                      {e.title} · {e.date}
                    </small>
                  </summary>
                  <div className="ets-experience">
                    <div>
                      <p>
                        When engineers reviewed an Amazon EMR cluster, they had
                        to piece together what ran, how long it ran, and what it
                        cost. During my internship, I built a FinOps agent that
                        let them ask those questions in plain language.
                      </p>
                      <p>
                        I built the AWS collection workflow in Lambda to combine
                        EMR job history, CloudWatch activity, and pricing. Long
                        runs saved checkpoints in S3 so processing could resume.
                        I tracked failed runs separately to keep incomplete
                        records out of the analysis.
                      </p>
                      <p>
                        I connected AWS activity and pricing records to a
                        Microsoft Fabric lakehouse and built routing for three
                        specialists covering spend, cluster operations, and
                        optimization.
                      </p>
                      <p>
                        To test the agents, I asked the same question several
                        ways and checked the answers against the source records.
                        I used those results to refine retrieval, then
                        demonstrated the system to engineers and leadership.
                      </p>
                    </div>
                  </div>
                </details>
              ) : (
                <TimelineEntry key={e.org} e={e} />
              ),
            )}
        </section>
        <section id="education">
          <h2>Education</h2>
          {timelineData
            .filter((e) => e.type === "education")
            .map((e) => (
              <TimelineEntry key={e.org} e={e} />
            ))}
          <h3>Professional credential</h3>
          {timelineData
            .filter((e) => e.type === "certification")
            .map((e) => (
              <TimelineEntry key={e.org} e={e} />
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
