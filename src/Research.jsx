import { featuredProjects } from "@/data/portfolioContent.js";

export const scholar =
  "https://scholar.google.com/citations?hl=en&user=dfyvng4AAAAJ";
const citation = (id) =>
  scholar + "&view_op=view_citation&citation_for_view=dfyvng4AAAAJ:" + id;

export default function Research({ expanded = false }) {
  return (
    <section id="research">
      <h2>Research projects and papers</h2>
      {!expanded && (
        <a href={`${import.meta.env.BASE_URL}research/`}>
          View my PhD research profile ↗
        </a>
      )}
      <article id="soil-models">
        <small>
          Prairie View A&amp;M University · Ongoing graduate research
        </small>
        <h3>Predicting soil carbon and nitrogen from field spectra</h3>
        <p>
          I compare lightweight neural networks with statistical models using
          group-aware validation. My MobileNet evaluation reached R² of 0.94. I
          also implemented a custom CNN with conventional and diffusion-based
          augmentation. A manuscript is in preparation.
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
      {expanded && (
        <>
          <article id="diabetes">
            <small>Texas Tech University · Fall 2025</small>
            <h3>Multimodal Type 2 diabetes prediction</h3>
            <p>
              I worked with Professor Victor Sheng and doctoral researchers to
              prepare data, select features, and compare machine learning and
              deep learning models for diabetes risk prediction.
            </p>
          </article>
          <article id="wildfire-smoke">
            <small>Computer vision project</small>
            <h3>Wildfire smoke classification and localization</h3>
            <p>
              I built a MobileNetV3 classifier to distinguish smoke from clear
              skies and clouds or fog. I used YOLOv8 to locate smoke in images
              and designed held-out splits to evaluate both tasks.
            </p>
            <a href="https://github.com/puskarkafle12/Wild-fire-detection">
              View project code ↗
            </a>
          </article>
        </>
      )}
    </section>
  );
}
