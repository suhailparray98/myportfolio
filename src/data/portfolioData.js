export const portfolioData = {
  profile: {
    initials: 'SP',
    name: 'Suhail Parray',
    role: 'Senior Data Engineer',
    kicker: 'DATA ENGINEER · CLOUD · DISTRIBUTED SYSTEMS',
    availability: 'OPEN TO DATA ENGINEERING OPPORTUNITIES',
    footerAvailability: 'OPEN FOR SENIOR DATA ENGINEER OPPORTUNITIES',
    yearsExperience: '4.6',
    location: 'Bangalore, India · Immediate / Flexible',
    email: 'suhailahmadparray07072000@gmail.com',
    phone: '+91 9541549619',
    phoneHref: '+919541549619',
    resumeUrl: 'https://drive.google.com/file/d/19TaRH_x82PrgOTslPqXUi8iZknCz0ofT/view?usp=sharing',
    linkedinUrl: 'https://www.linkedin.com/in/suhailiqbalparray/',
    githubUrl: 'https://github.com/suhailparray98',
    summaryShort:
      'Senior Data Engineer with 4.6 years of hands-on experience building production-grade data platforms, pipelines, and automation across Azure, Databricks, Microsoft Fabric, PySpark, Python, and SQL.',
    heroChips: ['Azure Databricks', 'PySpark', 'Microsoft Fabric', 'Python', 'SQL'],
    productionMindset: ['Metadata-driven', 'CDC', 'Medallion', 'Fault tolerant', 'Optimization'],
    snapshotMetrics: [
      { value: '4.5', suffix: '+', label: 'Years engineering', color: 'text-indigo-400' },
      { value: '15', suffix: '+', label: 'Pipelines delivered', color: 'text-purple-400' },
      { value: '3', suffix: '', label: 'Engineers led', color: 'text-white' },
      { value: 'AI', suffix: '+', label: 'Data quality systems', color: 'text-cyan-400' },
    ],
  },

  about: {
    paragraphs: [
      'I’m a Data Engineer with 4.6 years of experience specializing in building scalable, reliable, and intelligent data solutions across Microsoft Azure and Google Cloud. I have strong expertise in Microsoft Fabric, Azure Databricks, PySpark, Python, SQL, Azure Data Factory, Synapse Analytics, Kafka, Airflow, Hadoop, Hive, and Docker.',
      'I design and develop end-to-end, metadata-driven and fault-tolerant data pipelines supporting both full and incremental data processing using watermark-based strategies, covering the complete lifecycle from architecture and development to testing, deployment, and optimization.',
      'I’m also passionate about applying AI to data engineering and have built an AI-powered data profiling and quality dashboard that analyzes API-driven datasets and recommends data quality rules, data types, and exact field mappings.',
      'I enjoy solving complex data challenges and transforming raw data into scalable, automated, reliable, and business-ready data solutions.',
    ],
    stats: [
      { value: '4.6', label: 'Years Experience', accent: 'text-indigo-400' },
      { value: '25+', label: 'Projects Completed', accent: 'text-purple-400' },
      { value: '100+', label: 'LeetCode Questions Solved', accent: 'text-purple-400' },
      { value: 'Awarded', label: 'Performer of the Year [2025]', accent: 'text-purple-400' },
      { value: 'Recognized', label: 'Top 5% Learner of the Company', accent: 'text-purple-400' },
      { value: 'Taught', label: '20+ Students Data Engineering', accent: 'text-purple-400' },
      { value: 'Completed', label: '10+ Certifications', accent: 'text-purple-400' },
    ],
    pillars: [
      {
        icon: 'Cloud',
        color: 'bg-indigo-500/10 text-indigo-400',
        title: 'Azure Data Engineering',
        description:
          'Specialized in designing scalable and production-ready data solutions across Azure using Azure Databricks, Azure Data Factory, Microsoft Fabric, Synapse, and ADLS.',
      },
      {
        icon: 'Database',
        color: 'bg-purple-500/10 text-purple-400',
        title: 'Azure Databricks & PySpark',
        description:
          'Experienced in building distributed data processing solutions using Azure Databricks, PySpark, Python, and SQL for large-scale ingestion, transformation, and processing.',
      },
      {
        icon: 'Layers',
        color: 'bg-cyan-500/10 text-cyan-400',
        title: 'Microsoft Fabric & Metadata-Driven Pipelines',
        description:
          'Building end-to-end metadata-driven data pipelines in Microsoft Fabric, covering ingestion, transformation, orchestration, testing, deployment, and optimization.',
      },
      {
        icon: 'Workflow',
        color: 'bg-emerald-500/10 text-emerald-400',
        title: 'Azure Data Factory & ETL',
        description:
          'Designing and developing end-to-end ADF pipelines for data ingestion, orchestration, transformation, testing, deployment, and automated data workflows.',
      },
      {
        icon: 'RefreshCw',
        color: 'bg-amber-500/10 text-amber-400',
        title: 'Full & Incremental Data Processing',
        description:
          'Implementing full and incremental load frameworks using watermark-based processing for efficient, scalable, and reliable data movement.',
      },
      {
        icon: 'ShieldCheck',
        color: 'bg-rose-500/10 text-rose-400',
        title: 'Fault-Tolerant Data Engineering',
        description:
          'Building resilient data pipelines with fault handling, validation, recovery mechanisms, and reliable processing for high-volume production workloads.',
      },
      {
        icon: 'BarChart3',
        color: 'bg-blue-500/10 text-blue-400',
        title: 'Power BI & Data Analytics',
        description:
          'Transforming processed data into analytics-ready datasets and interactive Power BI dashboards to support reporting, visualization, and business insights.',
      },
      {
        icon: 'Sparkles',
        color: 'bg-violet-500/10 text-violet-400',
        title: 'AI-Powered Data Quality',
        description:
          'Built an AI-powered data profiling solution that analyzes API-driven datasets and recommends data quality rules, data types, and exact field mappings.',
      },
    ],
  },

  experience: [
    {
      id: 'legrand',
      current: true,
      role: 'Senior Data Engineer',
      company: 'Tata Consultancy Services',
      client: 'Legrand',
      accentDot: 'text-indigo-400',
      period: 'March 2026 – Present',
      location: 'Bangalore, India',
      leadership: null,
      highlights: [
        '15+ Full & Incremental Pipelines',
        'Medallion Architecture',
        'Hugging Face AI Profiling',
      ],
      bullets: [
        'Designed and developed 15+ full and incremental data pipelines using Microsoft Fabric, Azure Data Factory, PySpark, Python, and SQL.',
        'Implemented scalable Medallion Architecture across the Microsoft Fabric Lakehouse environment.',
        'Built metadata-driven and fault-tolerant pipelines with automation, logging, validation, error handling, recovery mechanisms, and watermark-based processing.',
        'Designed an AI-powered data profiling and quality solution that analyzes raw Fabric Lakehouse tables and extracts semantic metadata.',
        'Integrated Hugging Face capabilities to recommend precise data types, standardized column names, and automated data quality rules.',
      ],
      tech: [
        'Microsoft Fabric',
        'OneLake',
        'Azure Data Factory',
        'PySpark',
        'Python',
        'Delta Lake',
        'Hugging Face AI',
        'SQL',
      ],
    },
    {
      id: 'infineon-lead',
      current: false,
      role: 'Senior Data Engineer & Team Lead',
      company: 'Tata Consultancy Services',
      client: 'Infineon Technologies',
      accentDot: 'text-cyan-400',
      period: 'March 2024 – March 2026',
      location: 'Bangalore, India',
      leadership: 'Led a 3-member Data Engineering Team',
      highlights: [
        'Team of the Year Award',
        'Real-time Databricks Dashboard',
        'End-to-End CDC Pipelines',
      ],
      bullets: [
        'Led a 3-member Data Engineering team, providing technical architecture, design patterns, code reviews, and production support.',
        'Designed and built a real-time Databricks telemetry and monitoring dashboard to track daily pipeline runtimes, stage bottlenecks, and SLA margins.',
        'Automated pipeline failure alerts and routing to pipeline owners, replacing manual email monitoring and reducing incident MTTR by 75%.',
        'Designed and implemented end-to-end Change Data Capture (CDC) pipelines using Delta Lake Auto Loader for high-frequency incremental ingestion.',
        'Architected Databricks cluster cost-optimization strategies focused on workload efficiency, autoscaling, and resource utilization.',
        'Built a GenAI solution on top of Databricks enterprise data to assist business stakeholders in querying regulatory and compliance documentation.',
        'Continued ownership across design, development, deployment, monitoring, optimization, and production support.',
        'The team was recognized with a Team of the Year award by the client.',
      ],
      tech: [
        'Azure Databricks',
        'Delta Lake',
        'CDC',
        'Auto Loader',
        'Unity Catalog',
        'PySpark',
        'GenAI',
        'Python',
        'Azure DevOps',
      ],
    },
    {
      id: 'infineon-fullstack-de',
      current: false,
      role: 'Full-Stack Data Engineer',
      company: 'Tata Consultancy Services',
      client: 'Infineon Technologies',
      accentDot: 'text-purple-400',
      period: 'December 2022 – March 2024',
      location: 'Bangalore, India',
      leadership: null,
      highlights: [
        '60% Throughput Improvement',
        '100+ Parallel Batch Jobs',
        '100% Duplicate Elimination',
      ],
      bullets: [
        'Served as primary Data Engineer responsible for end-to-end data pipeline delivery from ingestion to production readiness.',
        'Built 10+ full and incremental data pipelines integrating enterprise sources including SAP, CRM, Eloqua, and Microsoft Customer Insights.',
        'Led the migration of Microsoft Dynamics CRM data to Azure Databricks, consolidating siloed sources and eliminating 100% duplicate records.',
        'Proposed and implemented Databricks Medallion Architecture with Unity Catalog for centralized access control and auditability.',
        'Optimized Databricks job orchestration to execute 100+ jobs in parallel batches, accelerating the end-to-end execution window by approximately 60%.',
        'Implemented automated CI/CD deployment pipelines using Azure DevOps with automated PyTest suites and validation gates.',
      ],
      tech: [
        'Azure Databricks',
        'PySpark',
        'Unity Catalog',
        'Azure Data Factory',
        'ADLS Gen2',
        'Azure DevOps',
        'PyTest',
        'SAP',
      ],
    },
    {
      id: 'infineon-crm',
      current: false,
      role: 'Python & CRM Systems Developer',
      company: 'Tata Consultancy Services',
      client: 'Infineon Technologies',
      accentDot: 'text-indigo-400',
      period: 'July 2022 – December 2022',
      location: 'Bangalore, India',
      leadership: null,
      highlights: ['REST API Integrations', 'Custom PCF Components', 'Automated Sales Onboarding'],
      bullets: [
        'Developed Model-Driven and Canvas Apps for CRM operations using Microsoft Power Apps, PCF (Power Apps Component Framework), and JavaScript.',
        'Built CRM functionality supporting customer onboarding and sales journeys, including customer creation and customer information management.',
        'Developed Python-based REST API integrations to extract CRM records for downstream analytics and reporting ingestion.',
        'Maintained enterprise CRM systems, resolving bugs, enhancing performance, and providing production support.',
      ],
      tech: ['Python', 'REST APIs', 'Microsoft Dynamics 365', 'Power Apps', 'JavaScript', 'SQL'],
    },
  ],

  education: {
    degree: 'Bachelor of Engineering — Computer Science & Engineering',
    institution: 'Model Institute of Engineering and Technology, Jammu',
    period: 'September 2018 – June 2022',
    score: '72%',
    highlights: ['Computer Science & Engineering', '72% Academic Score'],
  },

  projects: [
    {
      id: 'lakehouse-cdc',
      category: 'Data Engineering',
      icon: 'Database',
      gradient: 'from-indigo-900/60 to-purple-900/60 border-indigo-500/20',
      iconColor: 'text-indigo-400',
      tagColor: 'text-indigo-300',
      title: 'Enterprise Lakehouse Migration & CDC Platform',
      summary:
        'Designed scalable full, incremental, and CDC data pipelines on Azure Databricks using PySpark, Delta Lake, and metadata-driven processing with data governance and auditability.',
      tags: ['Databricks', 'PySpark', 'SQL'],
      badge: null,
      details: {
        problem:
          'Legacy batch pipelines caused high latency, duplicate records across siloed CRM/SAP sources, and limited auditability.',
        architecture:
          'Implemented Medallion Architecture (Bronze / Silver / Gold) with Delta Lake Auto Loader, watermark-based incremental ingestion, and Unity Catalog RBAC.',
        impact: [
          '100% duplicate elimination during Dynamics CRM consolidation',
          '~60% faster end-to-end execution via 100+ parallel batch jobs',
          'Centralized lineage, auditing, and automated CI/CD gates',
        ],
      },
    },
    {
      id: 'sehtiyab',
      category: 'Full-Stack',
      icon: 'HeartPulse',
      gradient: 'from-purple-900/60 to-pink-900/60 border-purple-500/20',
      iconColor: 'text-purple-400',
      tagColor: 'text-purple-300',
      title: 'Sehtiyab: Healthcare Platform',
      summary:
        'Built a full-stack healthcare platform connecting patients, doctors, and pharmacists with appointment booking, digital prescriptions, medical history, and medicine price comparison.',
      tags: ['React', 'Firebase'],
      badge: '🏆 Hackathon Winner',
      details: {
        problem:
          'Patients lacked a unified interface to manage prescriptions, compare medicine pricing, and coordinate directly with doctors and pharmacies.',
        architecture:
          'React frontend backed by Firebase Authentication, Cloud Firestore real-time database, and role-based workflows.',
        impact: [
          'Winner of Hackathon for real-world healthcare accessibility',
          'End-to-end digital prescription and appointment workflow',
          'Real-time medicine price comparison across local pharmacies',
        ],
      },
    },
    {
      id: 'hiring-doors',
      category: 'Automation',
      icon: 'Bot',
      gradient: 'from-cyan-900/60 to-blue-900/60 border-cyan-500/20',
      iconColor: 'text-cyan-400',
      tagColor: 'text-cyan-300',
      title: 'Hiring Doors: RPA Job Automation',
      summary:
        'Built an RPA solution that parses uploaded resumes, extracts key skills, and automatically discovers relevant job opportunities across multiple career platforms.',
      tags: ['RPA', 'HTML', 'PDF Processing'],
      badge: null,
      details: {
        problem:
          'Job seekers spend hours manually scanning career portals and matching listings against their resume skillsets.',
        architecture:
          'Automated PDF text extraction and skill-parsing engine integrated with RPA bots that aggregate and filter matching roles.',
        impact: [
          'Eliminates repetitive manual job-board searching',
          'Accurate keyword and skill extraction from PDF resumes',
          'Aggregated, deduplicated job recommendations',
        ],
      },
    },
  ],

  skillGroups: [
    {
      category: 'Big Data Engineering',
      domain: 'Data',
      skills: ['Hadoop', 'HDFS', 'Hive', 'Kafka', 'MapReduce'],
    },
    {
      category: 'Data Processing & Frameworks',
      domain: 'Data',
      skills: ['Apache Spark', 'PySpark', 'Pandas', 'NumPy', 'Matplotlib'],
    },
    {
      category: 'Programming & Query Languages',
      domain: 'Core',
      skills: ['Python', 'SQL'],
    },
    {
      category: 'Azure Data Engineering',
      domain: 'Cloud',
      skills: ['Azure Databricks', 'ADLS Gen2', 'Azure Data Factory', 'Azure Synapse', 'Azure SQL'],
    },
    {
      category: 'Modern Data Platforms',
      domain: 'Cloud',
      skills: ['Microsoft Fabric', 'Microsoft Dynamics 365', 'Azure Databricks'],
    },
    {
      category: 'Cloud Platforms',
      domain: 'Cloud',
      skills: ['Microsoft Azure', 'Google Cloud Platform'],
    },
    {
      category: 'Data Warehousing & Virtualization',
      domain: 'Data',
      skills: ['Denodo', 'DIVE', 'Azure SQL'],
    },
    {
      category: 'Data Integration & Orchestration',
      domain: 'Data',
      skills: ['Azure Data Factory', 'Apache Airflow', 'Azure Logic Apps'],
    },
    {
      category: 'APIs & Backend',
      domain: 'Core',
      skills: ['REST APIs', 'FastAPI', 'Python'],
    },
    {
      category: 'Data Visualization & Analytics',
      domain: 'Core',
      skills: ['Tableau', 'Matplotlib', 'Pandas'],
    },
    {
      category: 'DevOps & Collaboration',
      domain: 'Ops',
      skills: ['Azure DevOps', 'Jira', 'Docker'],
    },
    {
      category: 'Testing & Data Quality',
      domain: 'Ops',
      skills: ['PyTest', 'Unit Testing', 'Data Validation'],
    },
    {
      category: 'Business & Workflow Automation',
      domain: 'Ops',
      skills: ['Power Apps', 'Azure Logic Apps', 'Dynamics 365'],
    },
  ],

  recruiterPitch: {
    stats: [
      { label: 'Total Exp', value: '4.5+', color: 'text-slate-100' },
      { label: 'Target Role', value: 'Senior Data Eng', color: 'text-cyan-300' },
      { label: 'Status', value: 'Immediate / Active', color: 'text-emerald-400' },
      { label: 'Location', value: 'Bangalore (Remote/Relocatable)', color: 'text-slate-100' },
    ],
    executiveSummary:
      'Senior Data Engineer with 4.6 years across TCS client engagements, specializing in Azure Databricks, PySpark, Microsoft Fabric, Azure Data Factory, and SQL. Experienced in scalable lakehouse architecture, full/incremental processing, CDC, data quality, and production-grade pipeline engineering.',
    highlights: [
      'Built and optimized enterprise lakehouse pipelines across Azure Databricks and Microsoft Fabric for scalable batch and incremental processing.',
      'Implemented parallel Databricks job orchestration and pipeline optimization, improving end-to-end execution efficiency.',
      'Designed metadata-driven Medallion architecture with watermark-based incremental processing and fault-tolerant execution.',
      'Built an AI-powered data profiling and quality solution integrating Hugging Face capabilities for automated schema and data-quality recommendations.',
      'Strong foundation in Python, PySpark, SQL, distributed systems, cloud data engineering, and production support.',
    ],
    copyText: `Suhail Parray — Senior Data Engineer
4.6 years | Azure Databricks | Microsoft Fabric | PySpark | Python | SQL

Senior Data Engineer specializing in scalable lakehouse architecture, full/incremental processing, CDC, data quality, and production-grade Azure data engineering.

Key highlights:
• Enterprise lakehouse and migration pipelines
• Parallel Databricks orchestration and optimization
• Metadata-driven Microsoft Fabric Medallion architecture
• AI-powered data profiling and quality automation
• Strong Python, PySpark, SQL and distributed systems foundation`,
  },

  footerTags: [
    'Azure Data Engineering',
    'Azure Databricks',
    'PySpark',
    'Python',
    'Microsoft Fabric',
  ],
};
