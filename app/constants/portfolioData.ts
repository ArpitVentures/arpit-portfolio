export interface Project {
    id: string;
    title: string;
    tagline: string;
    category: 'Full-Stack' | 'Backend' | 'AI / ML' | 'Computer Vision' | 'Java';
    tags: string[];
    shortDesc: string;
    context: string;
    solution: string;
    impact?: string;
    features?: string[];
    status?: 'IN_PROGRESS' | 'COMPLETED';
    github: string;
    demo?: string;
    featured: boolean;
    isFoundation?: boolean;

    backgroundImage: string;
    backgroundColor: string;
}

export interface JourneyEvent {
    year: string;
    title: string;
    subtitle: string;
    description: string;
    cmd: string;
    status: 'COMPLETED' | 'IN_PROGRESS' | 'FUTURE';
}

export const systemProfile = {
    command: 'npx whoami --detailed',
    bio: "I'm a Computer Science student who enjoys understanding how software works beneath the surface. My interests lie in backend engineering, Java, and building practical applications that solve real problems.",
    philosophy: [
        'Understand the problem before writing code.',
        'Build software with clarity and purpose.',
        'Keep learning, experimenting, and improving.',
    ],
    currentFocus: [
        'Backend Engineering',
        'Java & System Design',
        'AI-Powered Applications',
        'Data Structures & Algorithms',
    ],
    futureGoals: [
        'Grow as a Software Engineer in Product-Based Companies',
        'Build reliable backend systems and practical tools',
        'Launch a SaaS product in the long term',
    ],
    details: [
        { label: 'Identity', value: 'Arpit Srivastava' },
        { label: 'Education', value: 'B.Tech CSE (AI/ML) · 2024–2028' },
        { label: 'Location', value: 'NCR, India' },
        { label: 'Focus', value: 'Backend Engineering & Java' },
        { label: 'Main Stack', value: 'Java · Python · Node.js' },
    ],
};

export const techArsenal = {
    marquee: [
        'Java',
        'Python',
        'TypeScript',
        'JavaScript',
        'SQL',
        'Node.js',
        'Express.js',
        'FastAPI',
        'PostgreSQL',
        'MongoDB',
        'Prisma ORM',
        'React.js',
    ],
    categories: [
        {
            cmd: '$ tech --backend',
            skills: [
                'Java',
                'Python',
                'Node.js',
                'Express.js',
                'FastAPI',
                'REST APIs',
                'PostgreSQL',
                'MongoDB',
            ],
        },
        {
            cmd: '$ tech --tooling',
            skills: [
                'Prisma ORM',
                'SQLAlchemy & Alembic',
                'Git & GitHub',
                'React.js',
                'TypeScript',
            ],
        },
    ],
};

export const projectsData: Project[] = [
    {
        id: 'orbiq-workspace',
        title: 'ORBIQ Productivity Workspace',
        tagline:
            'A full-stack productivity workspace for managing tasks, deadlines, and productivity insights.',
        category: 'Full-Stack',
        tags: [
            'React.js',
            'Vite',
            'Node.js',
            'Express.js',
            'MongoDB',
            'JWT',
            'Recharts',
        ],
        shortDesc:
            'A deployed productivity workspace featuring authentication, mission and task management, productivity analytics, subscription-related functionality, and automated issue reporting.',
        context:
            'Managing tasks, priorities, deadlines, and productivity information across disconnected tools can make everyday work difficult to organize and monitor.',
        solution:
            'Developed a full-stack productivity workspace using React and Vite on the frontend and Node.js, Express, and MongoDB on the backend. Implemented JWT authentication, mission and task management, productivity analytics, subscription-related functionality, and a Mission Support system with automated administrative email notifications.',
        impact:
            'Brings task organization, productivity insights, deadline tracking, and issue reporting together in one deployed application.',
        features: [
            'JWT Authentication & Profile Management',
            'Mission & Task Management',
            'Priority and Deadline Tracking',
            'Productivity Analytics & Telemetry',
            'Subscription & Plan Management',
            'Mission Support & Automated Email Notifications',
        ],
        status: 'COMPLETED',
        github: 'https://github.com/ArpitVentures/orbiq-by-arpit',
        demo: 'https://orbiq-by-arpit.vercel.app',
        featured: true,
        backgroundImage: '/projects/orbiq.png',
        backgroundColor: '#0B1020',
    },
    {
        id: 'fraudshield-risk-platform',
        title: 'FraudShield — Financial Risk & Fraud Detection',
        tagline:
            'A machine learning-based financial risk assessment and fraud detection framework. (Technical & Project Lead)',
        category: 'AI / ML',
        tags: [
            'Python',
            'FastAPI',
            'React.js',
            'Scikit-learn',
            'Random Forest',
            'SQLite',
            'SQLAlchemy',
            'Alembic',
            'Pandas',
            'NumPy',
            'JWT',
            'Joblib',
        ],
        shortDesc:
            'A team-built financial risk assessment platform combining transaction fraud detection and credit risk evaluation through separate Random Forest models.',
        context:
            'Identifying potentially fraudulent transactions and assessing credit risk requires structured data processing and predictive models that can support consistent evaluation.',
        solution:
            'Led a four-member team in developing a financial risk assessment platform using separate Scikit-learn Random Forest models for transaction fraud detection and credit delinquency prediction. Engineered data preparation and evaluation pipelines across IEEE-CIS (590K+ transactions) and Give Me Some Credit (150K records), using chronological and stratified holdout strategies respectively. Integrated FastAPI inference services with a React analytics dashboard.',
        impact:
            'Experimental models achieved ROC-AUC scores of 0.8669 for transaction fraud detection and 0.8573 for credit risk prediction on independent holdout datasets.',
        features: [
            'Separate Fraud Detection & Credit Risk Models',
            'Random Forest Classification with Scikit-learn',
            'IEEE-CIS & Give Me Some Credit Dataset Evaluation',
            'Chronological & Stratified Holdout Strategies',
            'FastAPI Backend & JWT Authentication',
            'SQLite Persistence with SQLAlchemy & Alembic',
            'React-Based Financial Analytics Dashboard',
        ],
        status: 'COMPLETED',
        github: 'https://github.com/ArpitVentures/Fraud-Shield',
        featured: true,
        backgroundImage: '/projects/financial-risk.png',
        backgroundColor: '#0B1020',
    },
    {
        id: 'devpulse-ai',
        title: 'DevPulse AI',
        tagline:
            'AI-powered code security analysis and live vulnerability research platform.',
        category: 'AI / ML',
        tags: [
            'Node.js',
            'Express.js',
            'TypeScript',
            'React.js',
            'Static Analysis',
            'NVIDIA Nemotron',
            'Tavily API',
        ],
        shortDesc:
            'A developer-focused security platform combining custom static analysis, dependency auditing, live security research, and AI-generated remediation guidance.',
        context:
            'Developers need to identify potentially vulnerable coding patterns, review dependency risks, and research security issues without relying on disconnected tools and manual investigation.',
        solution:
            'Built a full-stack security analysis platform with custom static security detectors, dependency auditing, GitHub public repository import, and local project uploads. Integrated Tavily Search API for live security intelligence and NVIDIA Nemotron through Nebius Token Factory for contextual explanations and remediation recommendations.',
        impact:
            'Combines automated code analysis, dependency intelligence, live security research, and AI-assisted remediation into a unified developer workflow.',
        features: [
            'Custom Static Security Detectors',
            'GitHub Repository Import & Local Project Upload',
            'Dependency Auditing',
            'Tavily-Powered Live Security Research',
            'NVIDIA Nemotron AI Explanations',
            'Graceful Degradation During External API Failures',
            '24 Passing Vitest Tests',
            'Security Analysis Dashboard',
        ],
        status: 'COMPLETED',
        github: 'https://github.com/ArpitVentures/DevPulse-AI',
        demo: 'https://devpulse-ai-iz95.onrender.com',
        featured: true,
        backgroundImage: '/projects/devpulse-ai.png',
        backgroundColor: '#0B1020',
    },
    {
        id: 'focus-guard-vision',
        title: 'FocusGuard Studio',
        tagline:
            'Real-time attention monitoring through interpretable computer vision and edge computing.',
        category: 'Computer Vision',
        tags: [
            'Python',
            'OpenCV',
            'MediaPipe',
            'NumPy',
            'PyQt6',
            'SQLite',
        ],
        shortDesc:
            'An offline desktop application that monitors attention using facial landmarks, blink analysis, drowsiness detection, and 3D head pose estimation.',
        context:
            'Long screen-based work sessions can lead to reduced attention, while cloud-dependent monitoring approaches may introduce unnecessary privacy concerns.',
        solution:
            'Built a modular, multithreaded Python desktop application using MediaPipe Face Mesh, OpenCV, and PyQt6. Implemented EAR-based blink analysis, drowsiness detection, solvePnP-based 3D head pose estimation, and an interpretable priority-based focus engine with SQLite-backed session telemetry.',
        impact:
            'Provides real-time attention feedback and session insights while keeping webcam processing and stored session data local to the machine.',
        features: [
            '478-Point MediaPipe Face Mesh',
            'EAR-Based Blink & Drowsiness Detection',
            '3D Head Pose Estimation',
            'Interpretable Focus Scoring Engine',
            'Real-Time PyQt6 Desktop Dashboard',
            'SQLite Session Analytics',
        ],
        status: 'COMPLETED',
        github: 'https://github.com/ArpitVentures/focus-guard-vision',
        featured: false,
        backgroundImage: '/projects/focusguard.png',
        backgroundColor: '#0B1020',
    },
    {
        id: 'arpit-os-portfolio',
        title: 'ARPIT.OS Developer Portfolio',
        tagline:
            'A terminal-inspired developer portfolio built to present projects, technologies, and engineering interests interactively.',
        category: 'Full-Stack',
        tags: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Framer Motion',
        ],
        shortDesc:
            'An interactive developer portfolio featuring project exploration, technology inspection, animated interfaces, and a responsive dark-themed design.',
        context:
            'Static resume summaries provide limited opportunities for visitors to explore a developer’s projects, technical stack, and engineering work in detail.',
        solution:
            'Built a responsive portfolio using Next.js, React, and TypeScript with a terminal-inspired visual identity, interactive technology inspector, project detail views, category filtering, and Framer Motion transitions.',
        impact:
            'Presents technical interests, technology usage, and project details through an interactive portfolio experience.',
        features: [
            'Interactive Tech Inspector',
            'Project Details & Category Filtering',
            'Animated UI with Framer Motion',
            'Responsive Terminal-Inspired Interface',
        ],
        status: 'COMPLETED',
        github: 'https://github.com/ArpitVentures/arpit-portfolio',
        demo: 'https://arpit-srivastava-real-portfolio.vercel.app/',
        featured: false,
        backgroundImage: '/projects/arpit-os.png',
        backgroundColor: '#0B1020',
    },
    {
        id: 'expense-tracker-java',
        title: 'Java Expense Tracker',
        tagline:
            'A console-based expense tracker built with Java, object-oriented design, and file-based persistence.',
        category: 'Java',
        tags: [
            'Java',
            'OOP',
            'ArrayList',
            'Collections',
            'File Handling',
        ],
        shortDesc:
            'A modular Java console application for recording, organizing, filtering, and reviewing personal expenses with persistent file storage.',
        context:
            'Recording and reviewing everyday expenses manually can become disorganized without structured records and simple category-based organization.',
        solution:
            'Built a menu-driven Java application using object-oriented design and a modular model-service-main structure. Used ArrayList for dynamic expense management and BufferedReader and FileWriter for persistent storage in a local text file.',
        impact:
            'Demonstrates practical Java fundamentals, modular application design, collection handling, and file-based data persistence.',
        features: [
            'Add & Delete Expenses',
            'Category-Based Expense Filtering',
            'Formatted Expense Records',
            'Total Expense Calculation',
            'Persistent Storage using File Handling',
        ],
        status: 'COMPLETED',
        github: 'https://github.com/ArpitVentures/Java-Expense-Tracker',
        featured: false,
        isFoundation: true,
        backgroundImage: '/projects/java-expense.png',
        backgroundColor: '#0B1020',
    },
    {
        id: 'dillidera',
        title: 'DilliDera',
        tagline:
            'A roommate discovery and shared accommodation platform designed for Delhi NCR.',
        category: 'Full-Stack',
        tags: [
            'Next.js',
            'React',
            'Java',
            'PostgreSQL',
        ],
        shortDesc:
            'An in-progress platform focused on transparent accommodation discovery, roommate compatibility, and Metro-connected living across Delhi NCR.',
        context:
            'Finding suitable shared accommodation and compatible roommates can involve unclear costs, limited transparency, and lifestyle mismatches.',
        solution:
            'Started developing DilliDera with a focus on transparent property listings, lifestyle-based roommate compatibility, verification, and better communication.',
        impact:
            'Aims to make shared accommodation discovery more transparent and compatibility-driven across Delhi NCR.',
        features: [
            'Property Discovery & Metro Connectivity',
            'Transparent Cost Breakdown',
            'Roommate Vibe & Habit Matching',
            'Verified Student / Bachelor Profiles',
            'Lifestyle Compatibility Preferences',
            'Real-Time Chat',
            'Replacement Roommate Discovery',
        ],
        status: 'IN_PROGRESS',
        github: 'https://github.com/ArpitVentures/DilliDera',
        demo: 'https://dilli-dera.vercel.app/',
        featured: false,
        backgroundImage: '/projects/dillidera.png',
        backgroundColor: '#0B1020',
    },
];

export const journeyEvents: JourneyEvent[] = [
    {
        year: '2024',
        title: 'Started B.Tech CSE (AI/ML)',
        subtitle: 'IILM University, Greater Noida',
        description:
            'Started Computer Science and Engineering with a focus on programming fundamentals, object-oriented design, and problem-solving.',
        cmd: '$ init --education',
        status: 'IN_PROGRESS',
    },
    {
        year: '2025',
        title: 'Java & OOP Foundations',
        subtitle: 'Core Programming & Problem Solving',
        description:
            'Built Java console applications and practiced data structures and algorithms to strengthen core software engineering fundamentals.',
        cmd: '$ javac ExpenseTracker.java',
        status: 'COMPLETED',
    },
    {
        year: '2026',
        title: 'Full-Stack, AI/ML & Computer Vision Projects',
        subtitle: 'ORBIQ, FraudShield, DevPulse AI & FocusGuard Studio',
        description:
            'Worked across React, Node.js, FastAPI, Scikit-learn, computer vision, databases, and AI-powered security analysis to build practical applications.',
        cmd: '$ run --projects',
        status: 'COMPLETED',
    },
    {
        year: '2027',
        title: 'Building DilliDera',
        subtitle: 'Roommate Discovery · Delhi NCR',
        description:
            'Developing a shared accommodation platform focused on transparent property discovery, lifestyle compatibility, and Metro-connected living across Delhi NCR.',
        cmd: '$ build --dillidera',
        status: 'IN_PROGRESS',
    },
    {
        year: 'Future',
        title: 'Software Engineer (PBCs & Systems)',
        subtitle: 'Backend & Scalable Software',
        description:
            'Aiming for strong software engineering roles in product-based companies with a focus on clean backend systems and continuous growth.',
        cmd: '$ deploy --career',
        status: 'FUTURE',
    },
];

export const contactInfo = {
    personalEmail: 'arpitsrivastava1101@gmail.com',
    businessEmail: 'geniusbillionairearpit@gmail.com',
    github: 'https://github.com/ArpitVentures',
    linkedin: 'https://www.linkedin.com/in/arpit-srivastava-wd',
    location: 'NCR, India',
    resume: '/documents/Arpit_Srivastava_SDE_Resume.pdf',
};