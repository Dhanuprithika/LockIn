import { CareerRole, CareerRecommendation } from '../types/careerDiscovery';

export const CAREER_CATALOGUE: CareerRole[] = [
  // ==========================================
  // Engineering & Technology (Fully Supported MVP)
  // ==========================================
  {
    id: 'ai-fullstack-engineer',
    title: 'AI Full Stack Engineer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Build modern responsive frontends, scalable backend APIs, and integrate LLMs, RAG, and vector databases.',
    skillTags: ['React', 'TypeScript', 'FastAPI / Node', 'LLMs / RAG', 'Vector DBs', 'Docker'],
    overview: 'An AI Full Stack Engineer combines classic full-stack web engineering expertise with cutting-edge Generative AI and ML engineering. They design interactive interfaces, manage high-throughput backend services, and integrate LLMs through retrieval-augmented generation (RAG) and model APIs.',
    responsibilities: [
      'Architect robust web applications with modern frontend frameworks and responsive UX.',
      'Design RESTful and streaming API endpoints to interface with LLMs and AI services.',
      'Implement Vector databases, semantic search pipelines, and hybrid retrieval techniques.',
      'Optimize AI inference latency, context window token budgets, and token caching.',
      'Ensure test coverage, CI/CD automation, containerization, and production telemetry.'
    ],
    technicalSkills: ['Frontend Architecture', 'API Design & WebSockets', 'Vector Search & Embeddings', 'Prompt Engineering & RAG', 'Relational & NoSQL Databases', 'Containerization'],
    softSkills: ['Problem Solving', 'Product Intuition', 'Continuous Learning', 'Cross-functional Collaboration'],
    toolsAndTech: ['React / Next.js', 'Python / FastAPI', 'TypeScript', 'PostgreSQL', 'ChromaDB / Pinecone', 'LangChain / LlamaIndex', 'Docker'],
    knowledgeAreas: ['Retrieval-Augmented Generation (RAG)', 'Context Window Optimization', 'Microservices Architecture', 'OAuth & API Security', 'Database Indexing'],
    careerProgression: [
      'Junior Full Stack Developer',
      'AI Full Stack Engineer',
      'Senior AI Systems Engineer',
      'Lead AI Architect / Engineering Manager'
    ],
    exampleProjects: [
      'Enterprise Knowledge-Base Search with Hybrid RAG & Vector Embeddings',
      'Real-Time Multimodal AI Assistant with Voice and Screen Context',
      'Automated Code Review Bot with Static Analysis & LLM Suggestions'
    ]
  },
  {
    id: 'fullstack-developer',
    title: 'Full Stack Developer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Develop end-to-end web applications covering user interface, business logic, databases, and deployment pipelines.',
    skillTags: ['React / Vue', 'Node.js / Python', 'PostgreSQL', 'REST & GraphQL', 'DevOps basics'],
    overview: 'A Full Stack Developer has proficiency in both client-side and server-side software development, building complete, responsive web applications from database modeling to user interaction.',
    responsibilities: [
      'Develop accessible and performant user interfaces with modern web frameworks.',
      'Design server-side logic, data schemas, and secure authentication flows.',
      'Connect external APIs and third-party services.',
      'Write automated unit and integration tests for frontend and backend.'
    ],
    technicalSkills: ['Client-Side Rendering & State', 'Server Architecture', 'SQL & NoSQL Modeling', 'API Integration', 'Version Control'],
    softSkills: ['Team Communication', 'Time Management', 'Attention to Detail'],
    toolsAndTech: ['React', 'Node.js / Express', 'PostgreSQL', 'Tailwind CSS', 'Git', 'Docker'],
    knowledgeAreas: ['Browser Internals', 'HTTP & Network Protocols', 'Caching & State Management', 'Security Best Practices'],
    careerProgression: ['Junior Developer', 'Full Stack Developer', 'Senior Full Stack Engineer', 'Principal Architect'],
    exampleProjects: ['SaaS Project Management Suite', 'Real-time Collaborative Whiteboard', 'E-commerce Marketplace with Stripe']
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Specialize in building performant, visually refined, and accessible web interfaces and design systems.',
    skillTags: ['React', 'TypeScript', 'Tailwind CSS', 'Web Performance', 'Accessibility'],
    overview: 'Frontend Developers craft the client-side experience of web applications, transforming design mockups into intuitive, high-performance, and responsive user interfaces.',
    responsibilities: [
      'Implement pixel-perfect, responsive UI layouts and component libraries.',
      'Optimize web performance, Core Web Vitals, and asset delivery.',
      'Ensure web accessibility (WCAG) standards and cross-browser consistency.',
      'Manage complex client state and asynchronous data synchronization.'
    ],
    technicalSkills: ['HTML5 / CSS3 / Modern JS', 'Component Architecture', 'State Management', 'Web Performance Optimization'],
    softSkills: ['Visual Empathy', 'User Focus', 'Creative Collaboration'],
    toolsAndTech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Figma', 'Jest / Playwright'],
    knowledgeAreas: ['DOM & Rendering Engine Lifecycle', 'CSS Grid & Flexbox', 'SPA Routing', 'Responsive Design'],
    careerProgression: ['Junior Frontend Developer', 'Frontend Developer', 'Senior Frontend Engineer', 'Frontend Platform Lead'],
    exampleProjects: ['Interactive Analytics Dashboard with Charting', 'Reusable Enterprise Design System Component Library']
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Architect robust server-side APIs, database systems, background processing, and core business logic.',
    skillTags: ['Python / Go / Node', 'PostgreSQL', 'Redis', 'Microservices', 'Distributed Systems'],
    overview: 'Backend Developers focus on server infrastructure, application logic, database architecture, and API integration, ensuring high reliability, scalability, and security.',
    responsibilities: [
      'Design, build, and maintain scalable REST and gRPC API services.',
      'Model and optimize relational and non-relational database schemas.',
      'Implement caching layers, message queues, and async task workers.',
      'Enforce security protocols, data encryption, and authorization controls.'
    ],
    technicalSkills: ['API Architecture', 'Database Optimization & SQL', 'Concurrency & Asynchronous Systems', 'Authentication & Cryptography'],
    softSkills: ['Analytical Rigor', 'Systematic Debugging', 'Documentation'],
    toolsAndTech: ['Python / FastAPI', 'Go', 'Node.js', 'PostgreSQL', 'Redis', 'RabbitMQ / Kafka'],
    knowledgeAreas: ['ACID Transactions', 'Rate Limiting & Throttling', 'Horizontal Scaling', 'Event-Driven Architectures'],
    careerProgression: ['Junior Backend Developer', 'Backend Developer', 'Senior Backend Engineer', 'Systems Architect'],
    exampleProjects: ['High-Throughput Order Matching Engine', 'Scalable Event Streaming Notification Service']
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Train, fine-tune, evaluate, and deploy machine learning models and deep learning pipelines to production.',
    skillTags: ['PyTorch', 'TensorFlow', 'Python', 'MLOps', 'Transformers', 'HuggingFace'],
    overview: 'Machine Learning Engineers build and deploy production models that process text, vision, and tabular data, taking theoretical models from experimentation to stable production deployment.',
    responsibilities: [
      'Prepare data preprocessing, feature engineering, and validation pipelines.',
      'Fine-tune foundation models and evaluate loss, accuracy, and latency benchmarks.',
      'Deploy models as scalable inference services with GPU acceleration.',
      'Monitor model drift, data quality, and continuous training in production.'
    ],
    technicalSkills: ['Deep Learning Frameworks', 'Mathematical Foundations (Linear Algebra, Calculus, Stats)', 'Model Evaluation & Benchmarking', 'MLOps'],
    softSkills: ['Scientific Curiosity', 'Hypothesis-Driven Problem Solving', 'Adaptability'],
    toolsAndTech: ['Python', 'PyTorch', 'Hugging Face Transformers', 'vLLM / ONNX', 'Docker', 'Weights & Biases'],
    knowledgeAreas: ['Transformer Architectures & Attention', 'Quantization (GGUF/AWQ)', 'Loss Functions & Optimization', 'Feature Stores'],
    careerProgression: ['Junior ML Engineer', 'ML Engineer', 'Senior AI/ML Specialist', 'Head of AI Research & Engineering'],
    exampleProjects: ['Domain-Adapted Fine-Tuned Code Generation Model', 'Low-Latency Semantic Search Engine']
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Analyze complex data sets, extract statistical insights, build predictive models, and guide strategic decisions.',
    skillTags: ['Python / R', 'Pandas', 'Statistical Modeling', 'Machine Learning', 'Data Visualization'],
    overview: 'Data Scientists transform raw multi-source data into actionable predictive insights and automated statistical models that drive core business strategy and product direction.',
    responsibilities: [
      'Extract, clean, and validate complex structured and unstructured data sets.',
      'Formulate hypotheses and conduct A/B testing and statistical analyses.',
      'Build predictive regression and classification models.',
      'Present findings and interactive visual dashboards to stakeholders.'
    ],
    technicalSkills: ['Probability & Statistics', 'Exploratory Data Analysis', 'Predictive Modeling', 'Data Visualization'],
    softSkills: ['Storytelling with Data', 'Business Acumen', 'Critical Thinking'],
    toolsAndTech: ['Python (Pandas, NumPy, Scikit-learn)', 'SQL', 'Tableau / Looker', 'Jupyter', 'R'],
    knowledgeAreas: ['A/B Testing Methodologies', 'Bayesian Inference', 'Clustering & Dimensionality Reduction'],
    careerProgression: ['Junior Data Scientist', 'Data Scientist', 'Senior Data Scientist', 'Chief Data Officer'],
    exampleProjects: ['Customer Churn Prediction Model', 'Dynamic Pricing Optimization Engine']
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Design, implement, and maintain resilient cloud infrastructure across AWS, GCP, or Azure.',
    skillTags: ['AWS / GCP', 'Terraform', 'Kubernetes', 'Linux', 'Networking', 'Security'],
    overview: 'Cloud Engineers build and manage cloud systems that allow organizations to scale applications reliably, securely, and cost-effectively.',
    responsibilities: [
      'Provision and manage cloud infrastructure using Infrastructure as Code (IaC).',
      'Implement VPC networking, subnets, firewall rules, and IAM policies.',
      'Optimize cloud hosting costs, resource utilization, and compute quotas.',
      'Establish disaster recovery, multi-region failover, and backup strategies.'
    ],
    technicalSkills: ['Cloud Architecture', 'Infrastructure as Code (Terraform)', 'Container Orchestration (Kubernetes)', 'Cloud Security & IAM'],
    softSkills: ['Crisis Management', 'Operational Discipline', 'Strategic Planning'],
    toolsAndTech: ['AWS / GCP / Azure', 'Terraform', 'Kubernetes', 'Linux Bash', 'CloudWatch / Datadog'],
    knowledgeAreas: ['VPC Peering & Routing', 'Serverless Functions', 'Zero-Trust Architecture', 'Cost Governance'],
    careerProgression: ['Junior Cloud Admin', 'Cloud Engineer', 'Senior Cloud Solutions Architect', 'Director of Infrastructure'],
    exampleProjects: ['Multi-Region High Availability Web Infrastructure on AWS', 'Terraform IaC Automated Cluster Provisioning']
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Automate build, test, and release pipelines to accelerate software delivery and improve reliability.',
    skillTags: ['CI/CD', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus', 'Monitoring'],
    overview: 'DevOps Engineers bridge software development and IT operations by establishing continuous integration, automated testing, containerized deployments, and observability.',
    responsibilities: [
      'Build and maintain reliable CI/CD deployment pipelines.',
      'Maintain Kubernetes clusters and container registries.',
      'Implement telemetry, log aggregation, and real-time incident alerting.',
      'Collaborate with developers to eliminate release bottlenecks and downtime.'
    ],
    technicalSkills: ['CI/CD Pipeline Automation', 'Containerization & Orchestration', 'Scripting (Bash, Python)', 'Site Reliability Engineering (SRE)'],
    softSkills: ['Incident Response', 'Empathy for Developers', 'Systems Mindset'],
    toolsAndTech: ['Docker', 'Kubernetes', 'GitHub Actions / GitLab CI', 'Helm', 'Prometheus / Grafana', 'ArgoCD'],
    knowledgeAreas: ['GitOps Workflows', 'Canary & Blue/Green Deployments', 'SLA/SLO/SLI Frameworks'],
    careerProgression: ['Junior DevOps Engineer', 'DevOps Engineer', 'Senior SRE / DevOps Lead', 'Head of Platform Engineering'],
    exampleProjects: ['Automated Zero-Downtime GitOps Pipeline with ArgoCD', 'Centralized Observability Stack with Grafana & Prometheus']
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    domain: 'Engineering & Technology',
    isMvpSupported: true,
    shortDescription: 'Protect organizational networks, systems, and data from digital threats, vulnerabilities, and cyberattacks.',
    skillTags: ['Network Security', 'Threat Detection', 'SIEM', 'Penetration Testing', 'Incident Response'],
    overview: 'Cybersecurity Analysts protect networks and computers from security breaches by monitoring for suspicious activity, conducting security assessments, and mitigating vulnerabilities.',
    responsibilities: [
      'Monitor networks and digital endpoints for suspicious activity and attacks.',
      'Conduct vulnerability scans, threat assessments, and penetration tests.',
      'Investigate security alerts and formulate incident response reports.',
      'Enforce security compliance policies and user access privileges.'
    ],
    technicalSkills: ['Network Protocol Analysis', 'SIEM & Threat Hunting', 'Vulnerability Assessment', 'Firewalls & Encryption'],
    softSkills: ['Vigilance', 'Integrity', 'Calm Under Pressure'],
    toolsAndTech: ['Wireshark', 'Splunk / ELK', 'Metasploit', 'Nmap', 'Burp Suite', 'Snort'],
    knowledgeAreas: ['OWASP Top 10', 'TCP/IP Packet Inspection', 'Zero-Day Mitigation', 'Cryptographic Standards'],
    careerProgression: ['SOC Analyst (Tier 1)', 'Cybersecurity Analyst', 'Senior Security Engineer', 'CISO'],
    exampleProjects: ['Enterprise Vulnerability Assessment & Mitigation Plan', 'Automated Threat Detection SIEM Pipeline']
  },

  // ==========================================
  // Business & Management (Catalogue / Future expansion)
  // ==========================================
  {
    id: 'product-manager',
    title: 'Product Manager',
    domain: 'Business & Management',
    isMvpSupported: false,
    shortDescription: 'Guide the success of a product and lead the cross-functional team that is responsible for improving it.',
    skillTags: ['Product Strategy', 'User Research', 'Agile / Scrum', 'Roadmapping', 'Data Analytics']
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    domain: 'Business & Management',
    isMvpSupported: false,
    shortDescription: 'Analyze business processes, identify needs, and evaluate solutions that deliver value to stakeholders.',
    skillTags: ['Requirements Gathering', 'Process Modeling', 'SQL', 'Financial Modeling']
  },
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    domain: 'Business & Management',
    isMvpSupported: false,
    shortDescription: 'Develop and execute marketing strategies to promote products, attract customers, and drive growth.',
    skillTags: ['Growth Strategy', 'SEO / SEM', 'Content Marketing', 'Analytics']
  },
  {
    id: 'operations-manager',
    title: 'Operations Manager',
    domain: 'Business & Management',
    isMvpSupported: false,
    shortDescription: 'Ensure the operational processes run smoothly, efficiently, and within budget across the organization.',
    skillTags: ['Process Optimization', 'Supply Chain', 'Vendor Management', 'Cost Control']
  },

  // ==========================================
  // Finance (Catalogue / Future expansion)
  // ==========================================
  {
    id: 'financial-analyst',
    title: 'Financial Analyst',
    domain: 'Finance',
    isMvpSupported: false,
    shortDescription: 'Guide businesses and individuals in decisions regarding investments, financial modeling, and risk evaluation.',
    skillTags: ['Financial Modeling', 'Excel / Financial Math', 'Valuation', 'Risk Analysis']
  },
  {
    id: 'investment-analyst',
    title: 'Investment Analyst',
    domain: 'Finance',
    isMvpSupported: false,
    shortDescription: 'Research financial markets, economic trends, and individual assets to inform investment strategies.',
    skillTags: ['Portfolio Management', 'Market Research', 'Equities & Bonds', 'Quantitative Analysis']
  },
  {
    id: 'accountant',
    title: 'Accountant',
    domain: 'Finance',
    isMvpSupported: false,
    shortDescription: 'Prepare, inspect, and maintain accurate financial records and ensure compliance with tax regulations.',
    skillTags: ['Financial Reporting', 'GAAP / IFRS', 'Auditing', 'Tax Compliance']
  },

  // ==========================================
  // Design & Creative (Catalogue / Future expansion)
  // ==========================================
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    domain: 'Design & Creative',
    isMvpSupported: false,
    shortDescription: 'Create intuitive, user-centered digital experiences through wireframes, prototypes, and user research.',
    skillTags: ['Figma', 'Wireframing', 'User Testing', 'Design Systems', 'Prototyping']
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    domain: 'Design & Creative',
    isMvpSupported: false,
    shortDescription: 'Communicate visual concepts that inspire, inform, and captivate consumers using digital and print media.',
    skillTags: ['Typography', 'Brand Identity', 'Adobe Creative Suite', 'Illustration']
  },
  {
    id: 'product-designer',
    title: 'Product Designer',
    domain: 'Design & Creative',
    isMvpSupported: false,
    shortDescription: 'Oversee the holistic end-to-end design of physical and digital products from concept to launch.',
    skillTags: ['Interaction Design', 'Product Strategy', 'User Journey Mapping', 'Figma']
  },

  // ==========================================
  // Education & Research (Catalogue / Future expansion)
  // ==========================================
  {
    id: 'research-scientist',
    title: 'Research Scientist',
    domain: 'Education & Research',
    isMvpSupported: false,
    shortDescription: 'Conduct applied or theoretical research to advance scientific knowledge and invent new technologies.',
    skillTags: ['Academic Writing', 'Experimental Design', 'Data Analysis', 'Grant Proposals']
  },
  {
    id: 'academic-researcher',
    title: 'Academic Researcher',
    domain: 'Education & Research',
    isMvpSupported: false,
    shortDescription: 'Lead scholarly investigations, publish peer-reviewed papers, and contribute to higher education curricula.',
    skillTags: ['Literature Review', 'Statistical Rigor', 'Peer Review', 'Mentorship']
  }
];

export const SAMPLE_AI_RECOMMENDATIONS: CareerRecommendation[] = [
  {
    careerId: 'ai-fullstack-engineer',
    careerTitle: 'AI Full Stack Engineer',
    matchScore: 94,
    reasoning: 'Your proven foundation in React components and REST backends, combined with high curiosity in LLM tools, creates a natural transition into production AI integration.',
    relevantExistingSkills: ['React & Component Architecture (92%)', 'REST APIs', 'TypeScript', 'Git'],
    skillsToDevelop: ['Vector Database Indexing & Embeddings', 'Hybrid RAG Pipelines', 'Context Window Cost Optimization']
  },
  {
    careerId: 'fullstack-developer',
    careerTitle: 'Full Stack Developer',
    matchScore: 89,
    reasoning: 'Strong alignment with your core web development skills. Immediate job readiness with minimal extra ramp-up required.',
    relevantExistingSkills: ['Frontend Component Lifecycles', 'RESTful API Services', 'State Management'],
    skillsToDevelop: ['Docker & Containerized Microservices', 'Relational Database Schema Tuning']
  },
  {
    careerId: 'ai-ml-engineer',
    careerTitle: 'AI/ML Engineer',
    matchScore: 78,
    reasoning: 'High conceptual interest in machine intelligence, but will require deeper mathematical training in linear algebra and PyTorch model fine-tuning.',
    relevantExistingSkills: ['Python Basics', 'Logical Reasoning', 'API Integrations'],
    skillsToDevelop: ['PyTorch Model Fine-Tuning', 'Mathematical Foundations (Calculus, Linear Algebra)', 'MLOps Deployment']
  }
];
