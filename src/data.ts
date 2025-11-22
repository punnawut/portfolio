export const personalInfo = {
    name: "Punnawut Prommalee",
    title: "Senior Software Developer",
    email: "punnawut.pro@gmail.com",
    phone: "098-925-8994",
    location: "Nonthaburi, Thailand",
    socials: {
        // Assuming these based on typical portfolios, but will leave empty or generic if not found
        // linkedin: "https://linkedin.com/in/punnawut-prommalee", 
        // github: "https://github.com/punnawut"
    }
};

export const experiences = [
    {
        company: "AXONS TECH CO., LTD.",
        role: "Senior Software Developer",
        period: "Sep 2024 - Present",
        description: "Designed and developed large-scale Warehouse Management System (WMS) solutions, focusing on high performance, scalability, and complex enterprise integrations including SAP ERP and Infor WMS.",
        achievements: [
            "Designed and implemented Vertical Slice Architecture to achieve clean separation of concerns and improve development scalability.",
            "Architected system-level components for the WMS platform, including service boundaries, integration flow, caching, and asynchronous processing.",
            "Implemented and maintained database migrations using Liquibase to ensure consistency across multiple environments.",
            "Set up and improved CI/CD pipelines on Azure DevOps, including resolving pipeline issues for the development team.",
            "Developed a Dynamic Interface Service enabling configuration-driven API creation, custom field mapping, centralized logging, and runtime API generation.",
            "Integrated SAP ERP with Infor WMS, handling master data, transactions, and real-time processing across systems.",
            "Refactored codebase to comply with SonarQube and Chemax standards improving code quality, maintainability, and security.",
            "Provided support and mentorship to junior developers, including code review, design guidance, and troubleshooting.",
            "Conducted internal knowledge-sharing sessions, such as introducing and training the development team on n8n workflow automation."
        ]
    },
    {
        company: "Bitkub Online Co., Ltd.",
        role: "Backend Developer",
        period: "May 2022 - Aug 2024",
        description: "Enhancing and maintaining the backend system of Thailand's leading cryptocurrency exchange.",
        achievements: [
            "Enhance and fix the backend system of bitkub.com website and mobile application.",
            "Improve the system to respond quickly to incident cases.",
            "Implement an alert system to notify the backend team of issues before customers report them.",
            "Design microservices for generating JWE format tokens.",
            "Act as the lead Scrum Master.",
            "Write documentation for the backend system.",
            "Modify the code to support automated deployment and rollback on Kubernetes.",
            "Provide support to the QA team.",
            "Set up a mock server on Docker for local testing of third-party APIs."
        ]
    },
    {
        company: "Kerry Express (Thailand) PCL.",
        role: "Senior - Software Development",
        period: "Oct 2021 - May 2022",
        description: "Developed and optimized logistics and service applications.",
        achievements: [
            "Service Send Line Notify (C#).",
            "One Stop Service (React TypeScript).",
            "Service Lazada (.NET Core, Python, Kafka, Docker, Jenkins).",
            "Fixed internal system problems.",
            "API Connect Amway.",
            "Changed Scheduler .NET Framework to .NET Core."
        ]
    },
    {
        company: "S.W. Tech & Media Co., Ltd.",
        role: "Full Stack Developer",
        period: "May 2018 - Sep 2021",
        description: "Full stack development for government and enterprise solutions.",
        achievements: [
            "Web Application for Export/Import Rubber (Dept of Agriculture) using ebXML (C# & PHP).",
            "Window Application for Login and staff register (C#).",
            "Web Application for Export/Import Sugar (Office of Cane and Sugar Board) using ebXML (C# & PHP).",
            "Web Application for spatial database (Dept of Agricultural Extension) (ReactJS & Express).",
            "Window Application Service for Thai smartcard reading (VB.NET).",
            "Window Application Service for signing PDF/A-3 using token key (C#).",
            "Mobile Application for Inspect Rubber (React Native).",
            "Mobile Application for Inspect Product (Flutter).",
            "Web API NSFLinkage connect to Dept of Provincial Administration (.NET Core).",
            "ebXML Gateway Connect with Thailand National Single Window (PHP Laravel).",
            "Mobile Application for connect glucose measurement by bluetooth (Java Android)."
        ]
    }
];

export const skills = {
    languages: ["C# .Net", ".Net Core", "VB.Net", "Golang", "Python", "Java (Android)", "PHP", "JavaScript", "TypeScript"],
    frontend: ["ReactJS", "React Native", "Flutter", "HTML", "CSS", "React TypeScript"],
    backend: ["Node.js Express", ".Net Core", "Laravel", ".NET 8"],
    database: ["SQL Server", "MySQL", "MongoDB", "PostgreSQL", "Oracle"],
    devops: ["Docker", "Kubernetes", "Jenkins", "GitLab-CI", "ArgoCD", "IIS", "XAMPP", "Azure Pipeline", "Liquibase"],
    tools: ["Apache Kafka", "Redis", "Git", "SVN", "Amazon SQS", "n8n"]
};

export const education = [
    {
        school: "Kasetsart University",
        degree: "Bachelor of Electrical Engineering",
        period: "2014 - 2017"
    }
];
