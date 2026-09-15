export function SummarySection() {
  return (
    <section id="summary" className="section reveal">
      <p className="section-label">Overview</p>
      <h2>Professional Summary</h2>
      <p>
        Data and AI engineer with 4+ years of experience building cloud data pipelines, grounded AI agents,
        retrieval-augmented applications, machine-learning systems, and production APIs. At Educational Testing
        Service, built a FinOps platform that connected natural-language questions to validated AWS operational and
        cost data across approximately 8,000 EMR clusters.
      </p>
      <div className="chips">
        <span>LLM + RAG</span>
        <span>Agentic AI + MCP</span>
        <span>PySpark ETL</span>
        <span>AWS + Microsoft Fabric</span>
        <span>FastAPI / Flask</span>
      </div>
    </section>
  )
}
