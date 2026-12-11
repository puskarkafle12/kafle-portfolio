import { featuredProjects } from "@/data/portfolioContent.js";
import ruleExtrapolationPdf from "@/assets/Rule-Extrapolation-in-Language-Models.pdf?url";
import wearableStressPdf from "@/assets/Sequence-to-Sequence-Stress-Prediction.pdf?url";

export const scholar =
  "https://scholar.google.com/citations?hl=en&user=dfyvng4AAAAJ";
const citation = (id) =>
  scholar + "&view_op=view_citation&citation_for_view=dfyvng4AAAAJ:" + id;

function ProjectDetails({ enabled, children, label = "Project details" }) {
  return enabled ? (
    <details className="research-details">
      <summary>{label}</summary>
      {children}
    </details>
  ) : (
    children
  );
}

export default function Research({ expanded = false }) {
  return (
    <section id="research">
      <h2>Research projects and papers</h2>
      {!expanded && (
        <a href={`${import.meta.env.BASE_URL}research/`}>
          View my PhD research profile
        </a>
      )}
      <article id="soil-models">
        <small>
          Prairie View A&amp;M University · Ongoing graduate research
        </small>
        <h3>Predicting soil carbon and nitrogen from field spectra</h3>
        {expanded && (
          <p>
            I use lightweight models to estimate soil carbon and nitrogen from
            field spectra.
          </p>
        )}
        <ProjectDetails enabled={expanded}>
          <p>
            I compare lightweight neural networks with statistical models using
            group-aware validation. My MobileNet evaluation reached R² of 0.94.
            I also implemented a custom CNN with conventional and
            diffusion-based augmentation. A manuscript is in preparation.
          </p>
          {expanded && (
            <p>
              I use field spectral measurements to estimate soil organic carbon
              and nitrogen. I compared partial least squares, PCA–Ridge,
              ExtraTrees, and ensemble models with lightweight neural networks.
              I applied spectral quality checks before modeling and kept
              augmented samples in the training partition to prevent leakage
              across validation groups.
            </p>
          )}
        </ProjectDetails>
      </article>
      <article id="drought-forecasting">
        <small>Prairie View A&amp;M University · Ongoing thesis research</small>
        <h3>
          Drought warnings under delayed weather data and geographic shift
        </h3>
        {expanded && (
          <p>
            I test how delayed weather data and geographic shifts affect drought
            warnings across Texas.
          </p>
        )}
        <ProjectDetails enabled={expanded}>
          <p>
            I’m studying rapid drought worsening across Texas county-week
            records using U.S. Drought Monitor severity and NASA POWER weather
            inputs. The current panel covers 254 counties from 2000 through
            2025.
          </p>
          <p>
            My experiments test how weather-data age and transfer to unseen
            western counties affect warning quality, calibration, and false
            positives. I use blocked time and geographic evaluation, persistence
            and logistic baselines, boosted trees, ordinal losses, and
            uncertainty intervals.
          </p>
          {expanded && (
            <>
              <p>
                The dataset contains 344,678 county-weeks. The primary event is
                a rise of at least 50 points on the Drought Severity and
                Coverage Index at the two- or four-week endpoint. I used
                separate periods for model fitting, probability calibration, and
                alert-threshold selection before evaluating later years and
                held-out western counties.
              </p>
              <p>
                In the 2024–2025 four-week test, the weather-plus-history tree
                model’s average precision fell from 0.304 with fresh inputs to
                0.194 with a simulated 28-day weather delay. With fresh data,
                the false-positive rate was 10.4% in the statewide test and
                36.6% when the model was trained and calibrated in eastern
                counties and evaluated in the western holdout. These
                retrospective results motivate evaluation with archived weather
                releases and additional geographic splits.
              </p>
            </>
          )}
        </ProjectDetails>
      </article>
      <article id="language-models" className="publication">
        <small>Texas Tech University · Group report</small>
        <h3>
          Rule Extrapolation in Language Models
          <span>A Study of Compositional Generalization on OOD Prompts</span>
        </h3>
        {expanded && (
          <p>
            In this co-authored report, we review how Transformers, recurrent
            networks, and state-space models respond when an input breaks one
            grammar rule while keeping others intact.
          </p>
        )}
        <ProjectDetails enabled={expanded} label="See details">
          <div
            className="publication-actions"
            role="group"
            aria-label="Paper links"
          >
            {expanded && (
              <a
                className="cta"
                href={ruleExtrapolationPdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                View paper <span aria-hidden="true">↗</span>
              </a>
            )}
            <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5968414">
              Read on SSRN
            </a>
            <a href="https://doi.org/10.2139/ssrn.5968414">DOI</a>
            {!expanded && <a href={citation("u5HHmVD_uO8C")}>Google Scholar</a>}
          </div>
        </ProjectDetails>
      </article>
      <article id="wearable-sensing">
        <h3>
          Sequence-to-Sequence Modeling for Stress Prediction from Multimodal
          Wearable Physiological Signals
        </h3>
        {expanded && (
          <p>
            I model stress using physiological time series from wearable
            sensors.
          </p>
        )}
        <ProjectDetails enabled={expanded} label="See details">
          <p>With Liyuan Gao and Victor S. Sheng</p>
          {expanded && (
            <p>
              I developed a reproducible workflow for physiological time-series
              windows from 903 participants. The workflow uses a six-layer 1D
              CNN and includes preprocessing, caching, training, and evaluation.
              Compared with the project baseline, reported RMSE fell by 15.62%
              and MAE by 19.72% in the project evaluation.
            </p>
          )}
          <div
            className="publication-actions"
            role="group"
            aria-label="Paper and project links"
          >
            {expanded && (
              <a
                className="cta"
                href={wearableStressPdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                View paper <span aria-hidden="true">↗</span>
              </a>
            )}
            {!expanded && <a href={citation("u-x6o8ySG0sC")}>Scholar entry</a>}
            <a href={featuredProjects[1].link}>Project code</a>
          </div>
        </ProjectDetails>
      </article>
      {expanded && (
        <>
          <article id="diabetes">
            <small>Texas Tech University · Fall 2025</small>
            <h3>Multimodal Type 2 diabetes prediction</h3>
            <p>
              I compared models for predicting Type 2 diabetes risk with
              multimodal health data.
            </p>
            <ProjectDetails enabled>
              <p>
                I worked with Professor Victor Sheng and doctoral researchers to
                prepare data, select features, and compare machine learning and
                deep learning models. We examined whether combining multiple
                types of health data could improve risk prediction.
              </p>
            </ProjectDetails>
          </article>
          <article id="wildfire-smoke">
            <small>Computer vision project</small>
            <h3>Wildfire smoke classification and localization</h3>
            <p>
              I built a pipeline to classify wildfire smoke and locate it in
              images.
            </p>
            <ProjectDetails enabled>
              <p>
                I built a MobileNetV3 classifier to distinguish smoke from clear
                skies and clouds or fog. I used YOLOv8 to locate smoke in images
                and designed held-out splits to evaluate both tasks.
              </p>
              <p>
                The classifier reached 96.23% held-out accuracy in the recorded
                evaluation. The detector reached 0.761 mAP at an
                intersection-over-union threshold of 0.50. I also built a Flask
                interface for inference.
              </p>
              <a href="https://github.com/puskarkafle12/Wild-fire-detection">
                View project code
              </a>
            </ProjectDetails>
          </article>
        </>
      )}
    </section>
  );
}
