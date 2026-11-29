export const MOCK_RECOMMENDATIONS = [
  {
    role: 'AI/ML Engineer',
    matchPercent: 92,
    reason: 'You like AI and already know Python.',
    topSkills: ['Python', 'PyTorch', 'Data Pipelines', 'Model Serving']
  },
  {
    role: 'Data Scientist',
    matchPercent: 84,
    reason: 'Strong maths interest and Python base.',
    topSkills: ['Statistics', 'Python', 'SQL', 'Predictive Modeling']
  },
  {
    role: 'Full Stack Developer',
    matchPercent: 61,
    reason: 'You know HTML and CSS already.',
    topSkills: ['React', 'JavaScript', 'Node.js', 'PostgreSQL']
  }
];

export const ALL_CAREER_ROLES = [
  {
    role: 'Full Stack Developer',
    iconName: 'LayoutGrid',
    topSkills: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    typicalDay: 'Build responsive client interfaces and robust backend APIs. Collaborate on code reviews and deploy microservices.'
  },
  {
    role: 'AI/ML Engineer',
    iconName: 'BrainCircuit',
    topSkills: ['Python', 'PyTorch', 'RAG Pipelines', 'Docker'],
    typicalDay: 'Train and fine-tune transformer models. Optimize inference pipelines and evaluate model accuracy on test benchmarks.'
  },
  {
    role: 'Data Scientist',
    iconName: 'TrendingUp',
    topSkills: ['Statistics', 'Pandas', 'SQL', 'A/B Testing'],
    typicalDay: 'Clean and explore complex business datasets. Build statistical models to extract predictive insights for stakeholders.'
  },
  {
    role: 'Data Engineer',
    iconName: 'Database',
    topSkills: ['SQL', 'Spark', 'Airflow', 'Data Warehousing'],
    typicalDay: 'Design distributed ETL pipelines and maintain warehouse schemas. Ensure high data reliability and low query latency.'
  },
  {
    role: 'Cloud/DevOps Engineer',
    iconName: 'Cloud',
    topSkills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
    typicalDay: 'Automate build and deployment pipelines. Maintain Kubernetes clusters, monitor system telemetry, and manage cloud security.'
  },
  {
    role: 'Cybersecurity Analyst',
    iconName: 'Shield',
    topSkills: ['Network Security', 'SIEM', 'Pen Testing', 'Threat Analysis'],
    typicalDay: 'Monitor network logs for anomaly detection and security threats. Conduct vulnerability assessments and enforce security policies.'
  }
];

export const MOCK_QUESTIONS = [
  {
    id: 'q1',
    skill: 'Python',
    question: 'What is the time complexity of looking up a key in a standard Python dictionary?',
    options: ['O(1) on average', 'O(n) always', 'O(log n)', 'O(n^2)'],
    correctIndex: 0
  },
  {
    id: 'q2',
    skill: 'Python',
    question: 'Which built-in function returns an iterator of tuples containing elements from each iterable?',
    options: ['map()', 'zip()', 'enumerate()', 'filter()'],
    correctIndex: 1
  },
  {
    id: 'q3',
    skill: 'Python',
    question: 'How are arguments passed in Python function calls?',
    options: ['Pass by value only', 'Pass by reference only', 'Pass by assignment (object reference)', 'Pass by copy'],
    correctIndex: 2
  },
  {
    id: 'q4',
    skill: 'Python',
    question: 'What is the difference between a list and a tuple in Python?',
    options: ['Lists are immutable, tuples are mutable', 'Lists are mutable, tuples are immutable', 'Lists cannot store strings', 'There is no difference'],
    correctIndex: 1
  },
  {
    id: 'q5',
    skill: 'Statistics',
    question: 'What does the p-value in a hypothesis test represent?',
    options: [
      'The probability that the null hypothesis is true',
      'The probability of observing data at least as extreme assuming the null hypothesis is true',
      'The probability that the alternative hypothesis is true',
      'The margin of error of the sample'
    ],
    correctIndex: 1
  },
  {
    id: 'q6',
    skill: 'Statistics',
    question: 'Which measure of central tendency is most robust to extreme outliers?',
    options: ['Mean', 'Median', 'Mode', 'Variance'],
    correctIndex: 1
  },
  {
    id: 'q7',
    skill: 'Statistics',
    question: 'If two events A and B are independent, what is P(A and B)?',
    options: ['P(A) + P(B)', 'P(A) * P(B)', 'P(A) / P(B)', 'P(A) - P(B)'],
    correctIndex: 1
  },
  {
    id: 'q8',
    skill: 'SQL',
    question: 'What is the key difference between WHERE and HAVING clauses in SQL?',
    options: [
      'WHERE filters rows before aggregation; HAVING filters groups after aggregation',
      'WHERE only works with numbers; HAVING works with text',
      'HAVING is faster than WHERE',
      'WHERE is used with JOIN; HAVING is used with SELECT'
    ],
    correctIndex: 0
  },
  {
    id: 'q9',
    skill: 'SQL',
    question: 'Which SQL constraint uniquely identifies each record in a database table?',
    options: ['FOREIGN KEY', 'CHECK', 'PRIMARY KEY', 'DEFAULT'],
    correctIndex: 2
  },
  {
    id: 'q10',
    skill: 'SQL',
    question: 'What does a LEFT JOIN return?',
    options: [
      'Only matching records from both tables',
      'All records from left table, and matched records from right table',
      'All records from right table only',
      'All records from both tables regardless of match'
    ],
    correctIndex: 1
  }
];

export const MOCK_ROADMAP_12WEEKS = {
  milestones: [
    {
      id: 'm1',
      number: 1,
      weeks: 'Weeks 1-3',
      focus: 'Python and Maths Foundations',
      status: 'current',
      tasks: [
        { id: 't1', title: 'Data structures, list comprehensions & generators in Python', hours: '2h', completed: false },
        { id: 't2', title: 'Linear algebra: vectors, matrices, and dot products in NumPy', hours: '3h', completed: false },
        { id: 't3', title: 'Probability distributions and hypothesis testing', hours: '2h', completed: false },
        { id: 't4', title: 'Calculus fundamentals: gradients, derivatives & chain rule', hours: '3h', completed: false }
      ],
      projects: [
        { id: 'p1', title: 'NumPy Matrix Calculator', description: 'Build an optimized linear algebra computational module from scratch.', level: 'Beginner' },
        { id: 'p2', title: 'Monte Carlo Simulation Engine', description: 'Simulate probabilistic stock price movements and risk outcomes.', level: 'Intermediate' },
        { id: 'p3', title: 'Statistical Hypothesis Testing Suite', description: 'Create an automated A/B test significance calculation CLI.', level: 'Beginner' }
      ]
    },
    {
      id: 'm2',
      number: 2,
      weeks: 'Weeks 4-6',
      focus: 'Data Analysis & SQL Pipelines',
      status: 'upcoming',
      tasks: [
        { id: 't5', title: 'Complex SQL queries, window functions & aggregations', hours: '3h', completed: false },
        { id: 't6', title: 'Exploratory data analysis with Pandas & Seaborn', hours: '2h', completed: false },
        { id: 't7', title: 'Data cleansing, missing values & feature scaling', hours: '2h', completed: false }
      ],
      projects: [
        { id: 'p4', title: 'E-commerce Sales Analytics Pipeline', description: 'Analyze customer purchase trends and churn factors with SQL & Pandas.', level: 'Beginner' },
        { id: 'p5', title: 'Interactive Financial Dashboard', description: 'Build clean exploratory visualization dashboards with Streamlit.', level: 'Intermediate' },
        { id: 'p6', title: 'Automated Web Scraper & ETL Loader', description: 'Extract dynamic web listings and load structured records into PostgreSQL.', level: 'Intermediate' }
      ]
    },
    {
      id: 'm3',
      number: 3,
      weeks: 'Weeks 7-9',
      focus: 'Machine Learning Models & Evaluation',
      status: 'upcoming',
      tasks: [
        { id: 't8', title: 'Supervised learning: regression, decision trees, random forests', hours: '3h', completed: false },
        { id: 't9', title: 'Model evaluation: precision, recall, ROC-AUC and cross-validation', hours: '2h', completed: false },
        { id: 't10', title: 'Unsupervised learning: K-means clustering & PCA', hours: '2h', completed: false }
      ],
      projects: [
        { id: 'p7', title: 'Customer Churn Predictor', description: 'Predict churn with high recall using tuned Random Forests.', level: 'Intermediate' },
        { id: 'p8', title: 'House Price Prediction Model', description: 'Implement regularized Ridge and Lasso regression with cross-validation.', level: 'Beginner' },
        { id: 'p9', title: 'Document Clustering & Topic Modeling', description: 'Group research abstracts using TF-IDF and K-Means clustering.', level: 'Intermediate' }
      ]
    },
    {
      id: 'm4',
      number: 4,
      weeks: 'Weeks 10-12',
      focus: 'Practical Application & Deployment',
      status: 'upcoming',
      tasks: [
        { id: 't11', title: 'Deep learning foundations: PyTorch tensors and neural networks', hours: '4h', completed: false },
        { id: 't12', title: 'Vector embeddings, semantic search and RAG retrieval', hours: '3h', completed: false },
        { id: 't13', title: 'FastAPI model serving and Docker containerization', hours: '3h', completed: false }
      ],
      projects: [
        { id: 'p10', title: 'RAG Knowledge-Base Search Assistant', description: 'Semantic retrieval assistant over private PDFs using ChromaDB & FastAPI.', level: 'Intermediate' },
        { id: 'p11', title: 'Image Classification API Service', description: 'Deploy a fine-tuned ResNet model inside a Dockerized REST container.', level: 'Intermediate' },
        { id: 'p12', title: 'Sentiment Analysis Streaming Pipeline', description: 'Real-time social review classification microservice with FastAPI.', level: 'Beginner' }
      ]
    }
  ]
};

export const MOCK_MENTOR_REPLY = {
  reply: "Start with Task 1 today. It takes 2 hours and fixes your Statistics gap.",
  suggestAdapt: false,
  quickReplies: ["Explain this task", "I'm stuck", "Interview prep"]
};
