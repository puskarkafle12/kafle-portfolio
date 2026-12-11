import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/index.css";
import Research, { scholar } from "./Research.jsx";
import { quickContactItems } from "@/data/portfolioContent.js";

const email = quickContactItems.find((item) => item.id === "email");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="page research-page">
      <header>
        <a href="../" className="brand" aria-label="Puskar Kafle portfolio">
          PK<span>.</span>
        </a>
        <a href="../">Main portfolio ↗</a>
      </header>
      <main>
        <section aria-labelledby="research-title">
          <small>Graduate researcher · Prairie View A&amp;M University</small>
          <h1 id="research-title">Puskar Kafle</h1>
          <h2>Machine learning research</h2>
          <p>
            I’m seeking fully funded PhD opportunities in machine learning and
            deep learning. I’m interested in how models generalize across
            locations, time periods, and sensor types.
          </p>
          <a className="cta" href={email.href}>
            Contact me about PhD opportunities
          </a>
          <a href={scholar}>Google Scholar ↗</a>
          <p>
            <strong>Research interests</strong>
            <br />
            Scientific machine learning, multimodal sensing, computer vision,
            time-series forecasting, and model evaluation.
          </p>
        </section>
        <Research expanded />
        <section id="academic-background">
          <h2>Academic background</h2>
          <p>
            <strong>Prairie View A&amp;M University</strong>
            <br />
            M.S. in Computer Science, expected May 2027
          </p>
          <p>
            <strong>Texas Tech University</strong>
            <br />
            Graduate coursework in computer science, Fall 2025
          </p>
          <p>
            <strong>Tribhuvan University</strong>
            <br />
            Bachelor’s in Computer Science, 2022
          </p>
        </section>
      </main>
    </div>
  </StrictMode>,
);
