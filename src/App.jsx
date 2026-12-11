import { useEffect, useRef, useState } from "react";
import { GITHUB_URL, LINKEDIN_URL, RESUME_FILENAME } from "@/config/site.js";
import {
  featuredProjects,
  quickContactItems,
  timelineData,
} from "@/data/portfolioContent.js";

import Research from "./Research.jsx";

const resumeUrl = () => `${import.meta.env.BASE_URL}${RESUME_FILENAME}`;

function EmployerLinks({ websites }) {
  if (!websites?.length) return null;
  return (
    <div className="employer-links">
      {websites.map(([label, url]) => (
        <a key={url} href={url} target="_blank" rel="noreferrer">
          {label} ↗
        </a>
      ))}
    </div>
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
      <EmployerLinks websites={e.websites} />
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
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header
        ref={headerRef}
        onKeyDown={(e) => {
          if (e.key === "Escape") menu(false);
        }}
      >
        <a href="#top" className="brand" aria-label="Puskar Kafle home">
          PK<span>.</span>
        </a>
        <button
          className="menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="portfolio-nav"
          onClick={() => menu(!open)}
        >
          {open
            ? "Close"
            : sections.find((name) => name.toLowerCase() === current) ||
              "Menu"}{" "}
          <span aria-hidden="true">⌄</span>
        </button>
        <nav id="portfolio-nav" aria-label="Portfolio" className={open ? "show" : ""} onClick={() => menu(false)}>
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
      <main id="main-content" tabIndex={-1}>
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
            <div className="hero-actions">
              <a className="cta" href={`${import.meta.env.BASE_URL}research/`}>
                View research profile <span aria-hidden="true">↗</span>
              </a>
              <a href={resumeUrl()} target="_blank" rel="noopener noreferrer">
                View résumé (PDF) <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <aside className="hero-note" aria-labelledby="profile-note">
            <h3 id="profile-note">Engineering and research</h3>
            <dl>
              <div>
                <dt>Cloud cost analysis · ETS</dt>
                <dd>
                  I built a multi-agent system that explains AWS spending using
                  cluster data.
                </dd>
              </div>
              <div>
                <dt>Healthcare data · Deerhold</dt>
                <dd>
                  I built PySpark pipelines to prepare healthcare records for
                  backend applications.
                </dd>
              </div>
              <div>
                <dt>Drought forecasting · Prairie View A&amp;M</dt>
                <dd>
                  My thesis tests how delayed weather data affects drought
                  warnings across Texas counties.
                </dd>
              </div>
            </dl>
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
                  <EmployerLinks websites={e.websites} />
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
