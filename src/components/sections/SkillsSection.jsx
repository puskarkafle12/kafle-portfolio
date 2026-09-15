export function SkillsSection() {
  return (
    <section id="skills" className="section reveal">
      <p className="section-label">Capabilities</p>
      <h2>Core Skills</h2>
      <div className="skills-grid">
        <article>
          <h3>AI & Machine Learning</h3>
          <p>Grounded agents, RAG, MCP, Amazon Bedrock, PyTorch, TensorFlow, scikit-learn, NLP</p>
        </article>
        <article>
          <h3>Data & Backend</h3>
          <p>Python, SQL, PySpark, PostgreSQL, Pandas, FastAPI, Flask, data validation</p>
        </article>
        <article>
          <h3>Cloud & Lakehouse</h3>
          <p>AWS Lambda, EMR, S3, CloudWatch, Glue, Microsoft Fabric, OneLake, Fabric Lakehouse</p>
        </article>
      </div>
    </section>
  )
}
