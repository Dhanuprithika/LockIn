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
  // --- Python (10 MCQs) ---
  {
    id: 'py1',
    skill: 'Python',
    difficulty: 'medium',
    question: 'What is the average time complexity of looking up a key in a standard Python dictionary?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
    correctIndex: 0
  },
  {
    id: 'py2',
    skill: 'Python',
    difficulty: 'fundamentals',
    question: 'Which built-in function returns an iterator of tuples pairing elements from each iterable?',
    options: ['map()', 'zip()', 'enumerate()', 'filter()'],
    correctIndex: 1
  },
  {
    id: 'py3',
    skill: 'Python',
    difficulty: 'hard',
    question: 'How are function arguments passed in Python?',
    options: ['Pass by value only', 'Pass by reference only', 'Pass by assignment (object reference)', 'Pass by copy'],
    correctIndex: 2
  },
  {
    id: 'py4',
    skill: 'Python',
    difficulty: 'fundamentals',
    question: 'What is the fundamental difference between a list and a tuple in Python?',
    options: ['Lists are immutable, tuples are mutable', 'Lists are mutable, tuples are immutable', 'Lists cannot store multiple data types', 'Tuples cannot be indexed'],
    correctIndex: 1
  },
  {
    id: 'py5',
    skill: 'Python',
    difficulty: 'medium',
    question: 'What keyword turns a standard Python function into a generator?',
    options: ['yield', 'generate', 'return', 'next'],
    correctIndex: 0
  },
  {
    id: 'py6',
    skill: 'Python',
    difficulty: 'hard',
    question: 'Which Python mechanism is responsible for preventing multiple native threads from executing Python bytecodes at once?',
    options: ['Garbage Collector (GC)', 'Global Interpreter Lock (GIL)', 'Process Lock (PL)', 'Asyncio Event Loop'],
    correctIndex: 1
  },
  {
    id: 'py7',
    skill: 'Python',
    difficulty: 'fundamentals',
    question: 'What does the `*args` and `**kwargs` syntax in a function definition allow?',
    options: [
      'Variable positional arguments and variable keyword arguments',
      'Pointer dereferencing and address assignment',
      'Mandatory keyword arguments and type constraints',
      'Mathematical multiplication and power operations'
    ],
    correctIndex: 0
  },
  {
    id: 'py8',
    skill: 'Python',
    difficulty: 'fundamentals',
    question: 'What is the output of `[i * 2 for i in range(4) if i % 2 == 0]`?',
    options: ['[0, 2, 4, 6]', '[0, 4]', '[2, 6]', '[0, 2]'],
    correctIndex: 1
  },
  {
    id: 'py9',
    skill: 'Python',
    difficulty: 'fundamentals',
    question: 'In Python, what is the purpose of the `__init__` method in a class?',
    options: ['To initialize an instance of the class', 'To destroy an object and free memory', 'To create a static method', 'To import parent class modules'],
    correctIndex: 0
  },
  {
    id: 'py10',
    skill: 'Python',
    difficulty: 'hard',
    question: 'What happens when you use a mutable default argument like `def append_to(item, target=[])`?',
    options: [
      'A new list is created each time the function is invoked',
      'The same list is reused across successive invocations',
      'Python throws a TypeError at definition time',
      'The argument becomes read-only'
    ],
    correctIndex: 1
  },

  // --- Statistics (10 MCQs) ---
  {
    id: 'stat1',
    skill: 'Statistics',
    difficulty: 'medium',
    question: 'What does the p-value in a hypothesis test represent?',
    options: [
      'The probability that the null hypothesis is true',
      'The probability of observing data at least as extreme assuming the null hypothesis is true',
      'The probability that the alternative hypothesis is false',
      'The standard error of the observed sample'
    ],
    correctIndex: 1
  },
  {
    id: 'stat2',
    skill: 'Statistics',
    difficulty: 'fundamentals',
    question: 'Which measure of central tendency is least sensitive to extreme outliers?',
    options: ['Mean', 'Median', 'Mode', 'Midrange'],
    correctIndex: 1
  },
  {
    id: 'stat3',
    skill: 'Statistics',
    difficulty: 'fundamentals',
    question: 'If two events A and B are independent, what is the probability P(A and B)?',
    options: ['P(A) + P(B)', 'P(A) * P(B)', 'P(A) / P(B)', 'P(A) + P(B) - P(A or B)'],
    correctIndex: 1
  },
  {
    id: 'stat4',
    skill: 'Statistics',
    difficulty: 'medium',
    question: 'According to the Central Limit Theorem, what distribution does the sample mean approach as sample size n grows large?',
    options: ['Uniform distribution', 'Normal distribution', 'Poisson distribution', 'Exponential distribution'],
    correctIndex: 1
  },
  {
    id: 'stat5',
    skill: 'Statistics',
    difficulty: 'hard',
    question: 'What constitutes a Type I error in statistical hypothesis testing?',
    options: [
      'Rejecting a true null hypothesis (False Positive)',
      'Failing to reject a false null hypothesis (False Negative)',
      'Calculating the standard deviation incorrectly',
      'Selecting an unrepresentative sample'
    ],
    correctIndex: 0
  },
  {
    id: 'stat6',
    skill: 'Statistics',
    difficulty: 'fundamentals',
    question: 'What is the relationship between Variance and Standard Deviation?',
    options: [
      'Standard Deviation is the square root of Variance',
      'Variance is the square root of Standard Deviation',
      'They are identical quantities measured in different units',
      'Variance is twice the Standard Deviation'
    ],
    correctIndex: 0
  },
  {
    id: 'stat7',
    skill: 'Statistics',
    difficulty: 'fundamentals',
    question: 'In a standard normal distribution (Z-distribution), what are the mean and standard deviation?',
    options: ['Mean = 0, Std Dev = 1', 'Mean = 1, Std Dev = 0', 'Mean = 0, Std Dev = 0', 'Mean = 100, Std Dev = 15'],
    correctIndex: 0
  },
  {
    id: 'stat8',
    skill: 'Statistics',
    difficulty: 'medium',
    question: 'What does a Pearson correlation coefficient of -0.85 indicate?',
    options: [
      'A strong negative linear relationship between two variables',
      'A weak negative relationship between two variables',
      'That one variable causes the other to decrease',
      'No linear relationship between the variables'
    ],
    correctIndex: 0
  },
  {
    id: 'stat9',
    skill: 'Statistics',
    difficulty: 'hard',
    question: 'What does Bayes theorem allow us to calculate?',
    options: [
      'Posterior probability from prior probability and likelihood',
      'The sample size needed for an A/B test',
      'The variance of an unknown population',
      'The median of a continuous distribution'
    ],
    correctIndex: 0
  },
  {
    id: 'stat10',
    skill: 'Statistics',
    difficulty: 'fundamentals',
    question: 'What is the interquartile range (IQR)?',
    options: [
      'The difference between the 75th percentile (Q3) and the 25th percentile (Q1)',
      'The difference between the maximum and minimum values in the sample',
      'The average distance between the median and mean',
      'The range encompassing 95% of data points'
    ],
    correctIndex: 0
  },

  // --- SQL (10 MCQs) ---
  {
    id: 'sql1',
    skill: 'SQL',
    difficulty: 'fundamentals',
    question: 'What is the primary difference between WHERE and HAVING clauses in SQL?',
    options: [
      'WHERE filters rows before aggregation; HAVING filters groups after aggregation',
      'WHERE only works with numbers; HAVING only works with strings',
      'HAVING is evaluated before FROM and WHERE',
      'WHERE can be used with GROUP BY but HAVING cannot'
    ],
    correctIndex: 0
  },
  {
    id: 'sql2',
    skill: 'SQL',
    difficulty: 'fundamentals',
    question: 'Which SQL constraint uniquely identifies each record and does not allow NULL values?',
    options: ['FOREIGN KEY', 'UNIQUE', 'PRIMARY KEY', 'CHECK'],
    correctIndex: 2
  },
  {
    id: 'sql3',
    skill: 'SQL',
    difficulty: 'fundamentals',
    question: 'What does a LEFT OUTER JOIN return?',
    options: [
      'Only records that have matching keys in both tables',
      'All records from the left table, and matched values from the right table (NULL when no match)',
      'All records from the right table only',
      'A Cartesian product of all rows'
    ],
    correctIndex: 1
  },
  {
    id: 'sql4',
    skill: 'SQL',
    difficulty: 'medium',
    question: 'What is the difference between UNION and UNION ALL in SQL?',
    options: [
      'UNION removes duplicate rows; UNION ALL retains all duplicates',
      'UNION ALL removes duplicate rows; UNION retains all duplicates',
      'UNION only works on tables with numeric columns',
      'UNION ALL performs an automatic sorting operation'
    ],
    correctIndex: 0
  },
  {
    id: 'sql5',
    skill: 'SQL',
    difficulty: 'hard',
    question: 'Which window function assigns a rank with no gaps in ranking values for ties?',
    options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'NTILE()'],
    correctIndex: 1
  },
  {
    id: 'sql6',
    skill: 'SQL',
    difficulty: 'medium',
    question: 'Which SQL statement is used to remove all rows from a table quickly without logging individual row deletions?',
    options: ['DROP TABLE', 'TRUNCATE TABLE', 'DELETE ALL', 'REMOVE FROM'],
    correctIndex: 1
  },
  {
    id: 'sql7',
    skill: 'SQL',
    difficulty: 'medium',
    question: 'What does an INDEX on a database table do?',
    options: [
      'Speeds up data retrieval operations at the cost of additional storage and slower writes',
      'Ensures data encryption on disk for sensitive fields',
      'Automatically normalizes the table schema to 3NF',
      'Prevents any duplicate rows from ever being inserted'
    ],
    correctIndex: 0
  },
  {
    id: 'sql8',
    skill: 'SQL',
    difficulty: 'fundamentals',
    question: 'How do you check for missing values in SQL?',
    options: ['WHERE column = NULL', 'WHERE column IS NULL', 'WHERE column == NIL', 'WHERE ISNULL(column) = FALSE'],
    correctIndex: 1
  },
  {
    id: 'sql9',
    skill: 'SQL',
    difficulty: 'hard',
    question: 'What does the ACID property in relational databases stand for?',
    options: [
      'Atomicity, Consistency, Isolation, Durability',
      'Accuracy, Concurrency, Integrity, Dependability',
      'Asynchronous, Cached, Indexed, Distributed',
      'Authorization, Control, Identification, Delegation'
    ],
    correctIndex: 0
  },
  {
    id: 'sql10',
    skill: 'SQL',
    difficulty: 'hard',
    question: 'What is a Common Table Expression (CTE) in SQL defined with?',
    options: ['WITH keyword', 'CREATE VIEW keyword', 'USING keyword', 'DECLARE keyword'],
    correctIndex: 0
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
