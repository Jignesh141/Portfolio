
export const personalInfo = {
  name: "Jignesh Patel",
  roles: [
    "Software Development Engineer",
    "Backend & Distributed Systems",
    "Cloud-Native Architect",
    "Full Stack Developer",
    "AI/ML Systems Builder"
  ],
  tagline: "Building high-throughput, reliable, scalable systems that impact customers at scale.",
  email: "jigneshpatel1412002@gmail.com",
  github: "https://github.com/Jignesh141",         
  linkedin: "https://www.linkedin.com/in/jigneshpatel141/",  
  resumeLink: "https://drive.google.com/file/d/13hPBT4Hgd0u2VcGlwD1J29lRJ5xA6j4E/view?usp=drive_link",                       
};

export const aboutText = {
  intro: `I'm a Software Engineer specializing in Backend & Distributed Systems with 2+ years of
  industry experience building and operating scalable, cloud-native systems. Currently completing
  my Master's in Computer Science at California State University, Fullerton (May 2026).`,

  description: `My expertise spans Java, Python, microservices architecture, and AWS cloud infrastructure.
  I have a proven track record of designing high-throughput services end-to-end — from system design
  through deployment, monitoring, and production support — with measurable impact: 25% latency reduction,
  20% cost savings, and 91% ML prediction accuracy on real production systems.`,

  highlight: `Actively seeking full-time Software Engineer roles where I can architect
  distributed systems that are fast, fault-tolerant, and built to scale.`,
};

export const skills = [
  {
    category: "Languages",
    items: ["Java", "Python", "C++", "Go", "TypeScript", "JavaScript", "Kotlin"],
  },
  {
    category: "Frameworks",
    items: ["Spring Boot", "React", "Angular", "Android SDK"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS (EC2, S3, Lambda, RDS, SQS, EKS, SageMaker, CloudWatch)", "Azure", "Docker", "Kubernetes"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Cassandra", "Elasticsearch"],
  },
  {
    category: "AI / Machine Learning",
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face Transformers", "LSTM", "Prophet", "LangChain", "OpenAI API", "NLP", "Computer Vision (OpenCV)"],
  },
  {
    category: "Messaging, Observability & DevOps",
    items: ["Apache Kafka", "AWS SQS", "Prometheus", "Grafana", "OpenTelemetry", "Splunk", "Jenkins", "Maven", "JUnit", "Mockito", "SonarQube"],
  },
];

export const experiences = [
  {
    title: "Software Engineer",
    company: "Cloudoffis Technologies LLP — Gandhinagar, India",
    date: "Jan 2023 – July 2024",
    description: [
      "Designed and developed enterprise-scale FinTech microservices using Java and Spring Boot, processing high-volume financial transactions across distributed service mesh architecture.",
      "Reduced API response latency by 25% by profiling REST endpoints, implementing Redis caching layers, and improving inter-service communication patterns.",
      "Architected and deployed AWS cloud infrastructure (EC2, S3, Lambda, SQS, RDS) supporting auto-scaling workloads, reducing operational costs by 20% while improving system reliability.",
      "Designed and optimized relational and NoSQL data models (MySQL, MongoDB), achieving 15% reduction in query latency through indexing strategies and schema normalization.",
      "Built comprehensive test suites (JUnit, Mockito) achieving 85%+ code coverage; led code reviews focused on reliability, performance, and maintainability.",
      "Owned production on-call responsibilities — triaged incidents, performed root cause analysis via Splunk log aggregation, and drove post-incident reviews.",
    ],
  },
  {
    title: "Master of Science — Computer Science",
    company: "California State University, Fullerton — Fullerton, CA",
    date: "Aug 2024 – May 2026",
    description: [
      "Relevant Courses: Advanced Algorithms, Advanced Database Management, Software Architecture, Computer Communication, Software Measurement, Modern Software Management.",
    ],
  },
  {
    title: "Bachelor of Science — Computer Science",
    company: "Gujarat Technological University — Ahmedabad, India",
    date: "June 2019 – May 2023",
    description: [
      "Relevant Courses: Data Structures & Algorithms, Operating Systems, DBMS, Machine Learning, Advanced Web Programming, Mobile Application Development, Network Security.",
    ],
  },
];

export const projects = [
  {
    title: "AI-Driven Predictive Automation for Kubernetes",
    description:
      "AI-powered DevOps framework enabling proactive autoscaling, anomaly detection, and self-healing for Kubernetes microservices. Built LSTM/Prophet time-series models achieving 91% prediction accuracy, enabling pre-emptive scaling 2–3 minutes before traffic spikes. Reduced incident response time by 40% and resource over-provisioning by 30%.",
    tags: ["Python", "Java", "Spring Boot", "Kubernetes", "Prometheus", "AWS EKS", "Docker", "OpenTelemetry"],
    github: "https://github.com/",   // 👈 add repo link
    live: "#",
    image: null,
  },
  {
    title: "NLP-Powered Document Intelligence Platform",
    description:
      "Distributed document processing pipeline performing automated text extraction, entity recognition, and semantic search across millions of unstructured documents using NLP transformer models. Achieved 92% relevance accuracy with BM25 + vector similarity hybrid search. Event-driven ingestion via Kafka and AWS Lambda.",
    tags: ["Python", "Java", "Spring Boot", "Kafka", "AWS Lambda", "Elasticsearch", "Hugging Face", "Docker"],
    github: "https://github.com/",   // 👈 add repo link
    live: "#",
    image: null,
  },
  {
    title: "Distributed Real-Time Messaging Platform",
    description:
      "Horizontally scalable real-time messaging system using Spring Boot microservices with WebSocket connections and Apache Kafka for fault-tolerant, ordered message delivery. Supports 10K+ concurrent connections with JWT auth, Kafka consumer group partitioning, and zero-downtime rolling deployments on AWS.",
    tags: ["Java", "Spring Boot", "Kafka", "WebSockets", "MongoDB", "AWS", "Docker", "Kubernetes"],
    github: "https://github.com/",   // 👈 add repo link
    live: "#",
    image: null,
  },
  {
    title: "Local Helpers — Service Marketplace",
    description:
      "Full-stack service marketplace connecting users with local service providers. Built RESTful APIs, automated scheduling workflows, and secure authentication. Deployed with Docker and Kubernetes on AWS for high availability and scalability.",
    tags: ["Spring Boot", "Angular", "MySQL", "AWS", "Docker", "Kubernetes"],
    github: "https://github.com/",   // 👈 add repo link
    live: "#",
    image: null,
  },
];

export const blogPosts = [
  {
    title: "Predictive Autoscaling with LSTM Models on Kubernetes",
    excerpt:
      "How I replaced reactive HPA scaling with ML-driven prediction that forecasts CPU/memory spikes 2–3 minutes in advance — achieving 91% accuracy and cutting incident response time by 40%...",
    date: "Mar 2026",
    readTime: "10 min read",
    tags: ["Kubernetes", "ML", "DevOps"],
    link: "#",
  },
  {
    title: "Building Hybrid Search: BM25 + Vector Similarity with Elasticsearch",
    excerpt:
      "How I architected a document intelligence platform that combines lexical and semantic search to achieve 92% relevance accuracy across millions of unstructured documents...",
    date: "Feb 2026",
    readTime: "9 min read",
    tags: ["NLP", "Elasticsearch", "Backend"],
    link: "#",
  },
  {
    title: "How I Cut AWS Costs by 20% Without Sacrificing Reliability",
    excerpt:
      "Practical strategies from production: right-sizing EC2 instances, moving workloads to Lambda + SQS, implementing Redis caching, and how it all reduced latency by 25% at the same time...",
    date: "Jan 2026",
    readTime: "7 min read",
    tags: ["AWS", "Cloud", "Spring Boot"],
    link: "#",
  },
];

export const navLinks = [
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "blog", title: "Blog" },
  { id: "contact", title: "Contact" },
];
