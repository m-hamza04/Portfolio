export const profile = {
    name: "Hamza Hamid",
    role: "Full-Stack Developer",
    location: "Karachi, Pakistan",
    tagline:
        "I build systems that hold up under real workloads — normalized schemas, role-based access, JWT Authorization and APIs that don't fall over.",
    email: "HamzaHamid415@gmail.com",
    phone: "+92-332-3791249",
    linkedin: "https://www.linkedin.com/in/hamza-hamid-99a269324/",
    github: "https://github.com/m-hamza04",
    aspiration:
        "Aiming for backend / full-stack engineering roles where I can work on data-heavy, production-grade systems — the kind with real constraints, not toy CRUD apps.",
};

export const education = {
    school: "NED University of Engineering and Technology",
    location: "Karachi, Pakistan",
    degree: "Bachelor of Computer Science",
    duration: "2024-2028",
    honor: "Fatima Jinnah merit-based academic scholarship recipient",
};

export const skills = [
    {
        category: "Languages",
        items: ["C", "C++", "Java", "JavaScript", "SQL", "Dart", "Python"],
    },
    {
        category: "Backend",
        items: ["Node.js", "Express.js", "REST APIs", "MVC Architecture", "Socket.io"],
    },
    {
        category: "Frontend",
        items: ["React.js", "Redux", "Tailwind", "HTML", "CSS", "Flutter", "JavaFx"],
    },
    {
        category: "Databases",
        items: ["Oracle 21c XE", "PL/SQL", "MySQL", "MongoDB", "Supabase", "MS Access"],
    },
    {
        category: "Concepts",
        items: ["OOP", "Data Structures", "Normalization", "Authentication", "OAuthorization", "JWT", "Design Pattern"],
    },
    {
        category: "Machine Learning",
        items: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Data Preprocessing", "Regression", , "Classification", "Supervised Learning"],
    },
];

export const projects = [
    {
        name: "Project Managment and Team Collaborative Platform",
        tag: "Full-Stack / Project Management",
        description:
            "A full-stack project management and team collaboration platform built during a Zenvyro Labs internship, with a three-layer architecture spanning backend, frontend, and a standalone admin console.",
        highlights: [
            "Node.js/TypeScript/Prisma/Supabase backend with Socket.io for real-time features",
            "React/Vite/TanStack/Redux frontend with a pastel design system and sage-teal accents",
            "Standalone React admin console with Recharts for analytics dashboards",
        ],
        stack: ["Node.js", "TypeScript", "Prisma", "Supabase", "React", "Vite", "Redux", "Socket.io"],
        stat: { label: "Type", value: "Full-Stack" },
        github: "https://github.com/m-hamza04/",
    },
    {
        name: "Real-Time Chat Application",
        tag: "Full Stack / MERN",
        description:
            "A full-stack real-time chat application with instant messaging, image sharing, and online presence, built with the MERN stack and Socket.io for live communication.",
        highlights: [
            "Real-time messaging and typing indicators via Socket.io",
            "JWT authentication with httpOnly cookies and protected routes",
            "Image uploads handled through Cloudinary, rate limiting and bot protection via Arcjet",
            "Global state managed with Redux Toolkit, UI built with Tailwind CSS and DaisyUI",
        ],
        stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind", "DaisyUI"],
        stat: { label: "Type", value: "Full Stack" },
        github: "https://github.com/m-hamza04/Chatify.git",
    },
    {
        name: "PSX Compass",
        tag: "Machine Learning / Data Science",
        description:
            "A stock direction and price-range analysis tool for 20 Pakistan Stock Exchange (PSX) stocks. It shows the probability of UP/DOWN and an 80% price range for the next 1, 5 and 10 trading days. It is an analysis tool, not financial advice.",
        highlights: [
            "Self-collected dataset of about 49,000 rows and 25 columns from PSX data, with 9 engineered model inputs (returns, RSI, volatility, SMA ratio, market return)",
            "4 classifiers (Logistic Regression, Random Forest, XGBoost, SVM) compared against baselines, using sklearn Pipelines, GridSearchCV with 5-fold time-series CV and calibrated probabilities",
            "Leakage-safe time-based split with a gap, an 80% price range from quantile Gradient Boosting vs a volatility baseline, and an honest evaluation (log loss, ROC-AUC, accuracy)",
            "Live prediction with saved-result fallback, a history page comparing past predictions with real outcomes, and a Streamlit app plus a Flask /predict API",
        ],
        stack: ["Python", "scikit-learn", "XGBoost", "Pandas", "NumPy", "Streamlit", "Flask", "Joblib", "Hugging Face"],
        stat: { label: "Type", value: "ML / Data Science" },
        github: "https://github.com/m-hamza04/PSX-Compass.git",
    },
    {
        name: "DebrisSweep",
        tag: "Algorithms / DAA CEP",
        description:
            "A space-debris removal planner built for the DAA CEP. It finds the cheapest corridor network from Mission Control to the debris objects, then loads removal jobs onto fuel-limited craft to remove the most collision risk. It includes a Streamlit GUI and a command-line interface.",
        highlights: [
            "Greedy network planning with Kruskal and a disjoint-set union. It returns a spanning forest when the network is split and lists the unreachable objects",
            "Multiple-knapsack DP that loads jobs onto fuel-limited craft to maximise removed risk, using only jobs on reachable objects",
            "Greedy loader for fleets too big for the DP (risk per fuel, best fit, single-job rescue). It guarantees at least ½ of the optimum for one craft and reports a proven upper bound on every run",
            "Step-by-step Kruskal animation, what-if editing, CSV export and a benchmark page in the GUI, backed by pytest and Hypothesis tests",
        ],
        stack: ["Python", "Streamlit", "Pytest", "Hypothesis", "Matplotlib", "Pandas"],
        stat: { label: "Type", value: "Algorithms" },
        github: "https://github.com/m-hamza04/Debris_sweep.git",
    },
    {
        name: "PSX IntelliTrade",
        tag: "Nodejs",
        description:
            "A three-tier stock portfolio and market analytics platform for the Pakistan Stock Exchange — React frontend, Express REST API, and an Oracle 21c XE database enforcing business logic through PL/SQL.",
        highlights: [
            "12 normalized tables with FK constraints and 3 analytical views",
            "Secure login with password hashing + trigger-based holdings reconciliation",
            "365-day volatility risk scoring and portfolio P&L analytics",
            "Role-based access, watchlists, and daily alerts across 20 PSX-listed companies",
        ],
        stack: ["Oracle 21c XE", "PL/SQL", "Node.js", "Express", "React", "Recharts"],
        stat: { label: "Tables", value: "12" },
        github: "https://github.com/m-hamza04/PSX_IntelliTrade.git",
    },
    {
        name: "Student Performance Tracking & Early Warning System",
        tag: "Desktop App / Java",
        description:
            "A desktop application that tracks student attendance and academic scores, calculating real-time performance metrics and automatically dispatching early warning alerts for at-risk students using decoupled design patterns.",
        highlights: [
            "Rule-based automated early warning engine powered by Strategy & Observer patterns",
            "Strict 5-layer decoupled architecture: FXML → Controller → Service → DAO → SQLite",
            "Full academic lifecycle management: attendance, assessments, and real-time performance analytics",
        ],
        stack: ["Java 21", "JavaFX", "SQLite", "Design Patterns", "Maven"],
        stat: { label: "Type", value: "Desktop GUI" },
        github: "https://github.com/m-hamza04/student_performance_tracking_system",
    },
    {
        name: "File Compression System",
        tag: "Systems / C++",
        description:
            "A GUI-based encoding/decoding tool that compresses text files while preserving data integrity, built on core data-structure fundamentals.",
        highlights: [
            "Custom compression and decompression algorithm",
            "Focus on storage efficiency without data loss",
        ],
        stack: ["C++", "Data Structures"],
        stat: { label: "Type", value: "GUI" },
        github: "https://github.com/m-hamza04/File-Compression",
    },
    {
        name: "Hotel Management System",
        tag: "Desktop / DBMS",
        description:
            "A desktop database application handling bookings, check-in/out, and room availability, built with C++ and MS Access using core OOP principles.",
        highlights: [
            "Modules for booking, customer records, and availability tracking",
            "OOP design: classes, inheritance, encapsulation",
            "Integrated CRUD operations against MS Access",
        ],
        stack: ["C++", "MS Access", "OOP"],
        stat: { label: "Type", value: "Desktop" },
        github: "https://github.com/m-hamza04/Hotel-Management-System",
    },
    {
        name: "E-Commerce Storefront",
        tag: "Backend",
        description:
            "A server-rendered e-commerce storefront and admin API built with Node.js and Express, using EJS for views and MongoDB for persistence, with JWT-based auth stored in httpOnly cookies.",
        highlights: [
            "Full-text product search with category filtering and pagination",
            "Role-based access control — admin-only routes for product create/update/delete",
            "First signup matching ADMIN_EMAIL auto-granted admin privileges",
            "Cart system with add/update/remove line items, gated behind auth",
        ],
        stack: ["Node.js", "Express", "EJS", "MongoDB", "JWT"],
        stat: { label: "Auth", value: "JWT" },
        github: "https://github.com/m-hamza04/E-commerce.git",
    },
    {
        name: "FormOpsNode",
        tag: "Backend",
        description:
            "A modular form and record management backend built with Node.js, structured around a clean MVC pattern for scalability and maintainability.",
        highlights: [
            "Full CRUD flow between frontend and backend",
            "Custom multi-parameter filtering and query engine",
            "Routes / Models / Config separation for a maintainable codebase",
        ],
        stack: ["Node.js", "Express", "MVC"],
        stat: { label: "Pattern", value: "MVC" },
        github: "https://github.com/m-hamza04/FormOpsNode.git",
    },

];
export const experience = [
    {
        role: "Backend Developer Intern",
        org: "Developer Hub Corporation",
        duration: "8 weeks",
        points: [
            "Built a RESTful Bookstore API with Node.js, Express, and MongoDB, implementing full CRUD operations with Mongoose schema modeling",
            "Developed a server-rendered eCommerce storefront with dynamic product listings, server-side search/filtering, and responsive layouts",
            "Implemented JWT authentication with role-gated admin routes for protected product management",
            "Tested APIs with Postman and documented setup, endpoints, and sample payloads in README files",
        ],
    },
    {
        role: "Full Stack Intern",
        org: "Zenvyro labs",
        duration: "8 weeks",
        points: [
            "Built Flowdeck, a full-stack project management and team collaboration platform, with a three-layer architecture: Node.js/TypeScript/Prisma/Supabase/Socket.io backend, React/Vite/TanStack/Redux frontend, and a standalone React admin console",
            "Designed a custom pastel UI system with sage-teal accents, sliding sidebar navigation, and priority-indicator components across the frontend and admin console",
            "Resolved production-level issues including Prisma v7 breaking changes, ESM/CommonJS module conflicts, and Docker build/deployment configuration",
            "Deployed backend on Railway and frontend on Vercel, seeding the app with realistic data for portfolio demos",
        ],
    },

];

export const activities = [
    {
        name: "TechFest — NEDUET",
        role: "Volunteer",
        points: [
            "Assisted in organizing and managing technical events, coordinating with participants and organizing teams",
            "Supported logistics, registration, and event coordination for a university-level technology festival",
        ],
    },
];

export const certification = [
    {
        name: "Google AI Professional Certificate",
        issuer: "Google (via Coursera)",
        skills: [
            "AI Fundamentals",
            "AI for Brainstorming and Planning",
            "AI for Research and Insights",
            "AI for Writing and Communicating",
            "AI for Content Creation",
            "AI for Data Analysis",
            "AI for App Building",
        ],
        credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/O5VW0BRTSTFJ'
    },
    {
        name: "The Full Stack Web Development 2026: Bootcamp",
        issuer: "Udemy",
        skills: [
            "MongoDB",
            "Express.js",
            "React",
            "Node.js",
            "PHP",
            "Python (Programming Language)",
        ],
        credentialUrl: 'https://ude.my/UC-e1ac88cc-143e-43ab-af68-a2096bf3a652'
    },
]