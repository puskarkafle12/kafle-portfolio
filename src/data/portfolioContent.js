import { LINKEDIN_URL } from '@/config/site.js'

export const featuredProjects = [
  {
    title: 'AI-Powered FinOps Data Platform',
    summary:
      'Built an enterprise agent and data platform for natural-language analysis of AWS operational and cost data across approximately 8,000 EMR clusters.',
    tech: 'AWS Lambda, EMR, CloudWatch, PostgreSQL, S3, Microsoft Fabric, OneLake, PySpark, Amazon Bedrock, MCP',
    featured: true,
  },
  {
    title: 'Multimodal Stress Prediction Research',
    summary:
      'Multimodal stress prediction from wearable data using machine learning.',
    tech: 'Python, Multimodal AI, Graduate Research',
    link: 'https://github.com/puskarkafle12/multimodal-stress-detection-from-wearables',
    featured: true,
  },
  {
    title: 'Lightweight Soil Carbon and Nitrogen Modeling',
    summary:
      'Shell USA-funded PVAMU research comparing MobileNet, CNN, PLS, PCA-Ridge, ExtraTrees, and ensemble models, with a reported best R-squared of 0.94.',
    tech: 'Python, PyTorch, TensorFlow, MobileNet, scikit-learn, Group-Aware Validation',
    featured: true,
  },
  {
    title: 'Bulk IPO Workflow Automation',
    summary:
      'IPO workflow automation to improve speed, reliability, and scalable execution.',
    tech: 'JavaScript, Automation',
    link: 'https://github.com/puskarkafle12/bulk-ipo',
  },
  {
    title: 'Stock Market Prediction (RNN / LSTM)',
    summary:
      'RNN/LSTM time-series model for stock market forecasting.',
    tech: 'Python, Deep Learning, Time-Series',
    link: 'https://github.com/puskarkafle12/stock_market_prediction',
  },
]

/** Contact row for hero + contact section */
export const quickContactItems = [
  {
    id: 'email',
    label: 'Email',
    value: 'puskarkafle2031@gmail.com',
    href: 'mailto:puskarkafle2031@gmail.com',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+1 (806) 441-9487',
    copyValue: '+18064419487',
    href: 'tel:+18064419487',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/puskarkafle',
    href: LINKEDIN_URL,
  },
]

/** Work, education, and certification entries for the Experience section */
export const timelineData = [
  {
    type: 'work',
    title: 'Data Operations (DataOps) Intern',
    org: 'Educational Testing Service (ETS)',
    websites: [['Visit Educational Testing Service (ETS)', 'https://www.ets.org/']],
    location: 'Princeton, New Jersey',
    date: 'May 2026 - Aug 2026',
    bullets: [
      'Designed and built an AI-powered FinOps solution for natural-language exploration of AWS operational and cost data.',
      'Engineered resilient full and incremental ingestion for approximately 8,000 production EMR clusters, combining EMR metadata, CloudWatch metrics, EC2 details, pricing data, and job-step history.',
      'Integrated AWS Lambda, PostgreSQL, partitioned S3 storage, Microsoft Fabric, OneLake, Fabric Lakehouse, PySpark, Amazon Bedrock, and MCP-based agent workflows.',
      'Validated generated answers against authoritative source records, stress-tested varied questions, and refined retrieval and grounding logic to reduce inconsistent or unsupported responses.',
      'Presented the architecture, validation findings, and working agent demonstrations to technical stakeholders and leadership.',
    ],
    stack:
      'Python, SQL, PySpark, AWS Lambda, EMR, S3, CloudWatch, PostgreSQL, Microsoft Fabric, OneLake, Amazon Bedrock, MCP',
  },
  {
    type: 'work',
    title: 'Software Engineer',
    org: 'Deerhold Ltd.',
    websites: [['Visit Deerhold', 'https://www.deerhold.com/']],
    location: 'Kathmandu, Nepal',
    date: 'Feb 2023 - Aug 2025',
    bullets: [
      'I built a Python and PySpark engine that transformed healthcare data for backend applications. For hierarchical records, I used depth-first and breadth-first traversal to work through the data.',
      'I mapped and integrated data sources using Informatica, SSIS, and Azure Data Factory. In Airflow, I scheduled independent jobs to run concurrently, sequenced jobs with dependencies, and logged failures for investigation.',
      'I developed a Japanese press-release drafting workflow that combined language-model fine-tuning with vector search over a custom database. My Flask service streamed the draft as it was generated and let users revise the prompt to request another version.',
      'I built Flask and FastAPI services for data access and automated web data collection. My application work also included a TypeScript frontend and an Express.js backend connected to a database through an ORM.',
    ],
    stack:
      'PyTorch, TensorFlow, scikit-learn, Pandas, PySpark, Flask, FastAPI, AWS Glue, EC2, S3, MongoDB, MySQL',
  },
  {
    type: 'work',
    title: 'Associate Software Engineer',
    org: 'Suga Inc. Pvt. Ltd.',
    websites: [['Suga Incorporation on Merojob', 'https://merojob.com/employer/suga-incorporation/services']],
    location: 'Kathmandu, Nepal',
    date: 'Oct 2021 - Jan 2023',
    bullets: [
      'I built a sentiment-analysis system for individual stocks. I used Beautiful Soup and Selenium to collect both current and historical financial news for the prediction workflow.',
      'I prepared article text by splitting it into tokens and reducing words to their base forms. I used BERT embeddings to represent the language in each article for the sentiment model.',
      'I exposed predictions through FastAPI and connected the service to frontend applications so users could retrieve current results for a stock symbol.',
    ],
    stack: 'Python, Web Scraping, Pandas, BERT, Flask, scikit-learn',
  },
  {
    type: 'work',
    title: 'Python/ML Trainer',
    org: 'VS International College, College of Applied Business',
    websites: [['VS International College', 'https://vsic.edu.np/'], ['College of Applied Business', 'https://www.cab.edu.np/']],
    location: 'Kathmandu, Nepal',
    date: 'Jul 2021 - Aug 2021',
    bullets: [
      'I taught elective Python and machine learning courses to final-year Bachelor of Computer Applications students in Kathmandu.',
      'I led programming labs where students applied the concepts from class in Python. During exercises, I worked through their questions about both the machine learning method and the code implementing it.',
      'I helped students debug their own programs during hands-on assignments, working with them on the specific errors they encountered.',
    ],
    stack: 'Python, Machine Learning, Mentorship',
  },
  {
    type: 'education',
    title: 'M.S. in Computer Science - GPA: 4.0/4.0',
    org: 'Prairie View A&M University',
    location: 'Prairie View, Texas',
    date: 'Expected May 2027',
    bullets: [
      'Conducting Shell USA-funded research on lightweight deep learning for soil carbon and nitrogen prediction, with a reported best R-squared of 0.94.',
    ],
    stack: 'Computer Science, Scientific Machine Learning, Trustworthy AI',
  },
  {
    type: 'education',
    title: 'Graduate Coursework in Computer Science - GPA: 4.0/4.0',
    org: 'Texas Tech University',
    location: 'Lubbock, Texas',
    date: 'Aug 2025 - Dec 2025',
    bullets: [
      'Completed one semester of graduate coursework including Intelligent Systems and Deep Learning.',
      'Conducted independent research on Type 2 Diabetes prediction using multimodal AI under Professor Victor Sheng.',
    ],
    stack: 'Intelligent Systems, Deep Learning, Research',
  },
  {
    type: 'education',
    title: "Bachelor's in Computer Science",
    org: 'Tribhuvan University',
    location: 'Lalitpur, Nepal',
    date: 'Nov 2018 - Dec 2022',
    bullets: [
      'Graduated with a 3.8/4.0 GPA and achieved topper recognition twice.',
      'Organized Python workshops for junior-level students.',
      'Final projects included GAN-based virtual try-on, stock market price scraper, and stock ordering bot.',
    ],
    stack: 'Computer Science, GANs, Python',
  },
  {
    type: 'certification',
    title: 'Micro Degree in Machine Learning',
    org: 'Fusemachines Nepal Pvt. Ltd.',
    location: 'Kathmandu, Nepal',
    date: 'Jan 2022 - May 2022',
    bullets: [
      'Built projects on accident severity prediction and LSTM-based stock market forecasting.',
      'Covered supervised and unsupervised learning, RL, CNNs, RNNs, GANs, transfer learning, and NLP.',
    ],
    stack: 'PyTorch, TensorFlow, LSTM, NLP',
  },
]
