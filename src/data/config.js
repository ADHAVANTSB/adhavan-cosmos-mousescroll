import { asset } from "../utils/asset";

export const siteConfig = {
  name: "Adhavan T S B",
  displayName: "Adhavan",
  initials: "AT",
  role: "Full Stack Developer",
  secondaryRole: "Software Engineer & Data Engineer",
  location: "Chennai, India",
  availability: "Open to relevant opportunities",
  experience: "2+ years",
  summary:
    "I'm a Full Stack Developer with experience building modern web applications, backend services and data-driven solutions. I work primarily with .NET, Angular, SQL Server and Microsoft Azure, with additional experience in Python-based APIs and data engineering.",
  resumeUrl: asset("Adhavan_TSB_Resume.pdf"),
  resumeDownloadName: "Adhavan_TSB_Resume.pdf",
  stats: [
    { value: "2+", label: "Years Experience" },
    { value: "6", label: "Featured Projects" },
  ],
  openToWork: true,
  socials: {
    github: "https://github.com/ADHAVANTSB",
    linkedin: "https://www.linkedin.com/in/adhavan-tsb",
  },
  githubUsername: "ADHAVANTSB",
  email: "adhavan955@gmail.com",
  phone: "+91 73584 17698",
};

export const about = {
  eyebrow: "System Logs",
  heading: "Building reliable",
  headingAccent: "digital",
  headingTail: "experiences.",
  paragraphs: [
    "I'm a Full Stack Developer based in Chennai, working across .NET, Angular, SQL Server and Microsoft Azure. My day-to-day is building APIs, connecting data and turning business workflows into software people can depend on.",
    "At TechStar Group I work on healthcare and enterprise applications, Azure Functions and Power Platform solutions. Before that, at PALGenie Technologies, I built Python and FastAPI services around document extraction. I care about clean contracts, sensible data models and interfaces that stay out of the way.",
  ],
  tags: [".NET Full Stack", "Data Engineering", "Microsoft Azure"],
  photo: {
    webp: asset("Adhavan-720.webp"),
    webpSrcSet: `${asset("Adhavan-400.webp")} 400w, ${asset("Adhavan-720.webp")} 720w`,
    fallback: asset("Adhavan-720.jpg"),
    alt: "Adhavan T S B",
  },
};

export const skillGroups = [
  {
    title: "Backend",
    accent: "#8b5cf6",
    skills: [
      { name: "C#", icon: "SiSharp" },
      { name: ".NET 8", icon: "SiDotnet" },
      { name: "ASP.NET Core", icon: "SiDotnet" },
      { name: "Web API", icon: "TbApi" },
      { name: "Entity Framework", icon: "SiDotnet" },
      { name: "Microservices", icon: "TbTopologyStar3" },
      { name: "Python", icon: "SiPython" },
      { name: "FastAPI", icon: "SiFastapi" },
    ],
  },
  {
    title: "Frontend",
    accent: "#06b6d4",
    skills: [
      { name: "Angular", icon: "SiAngular" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "HTML", icon: "SiHtml5" },
      { name: "CSS", icon: "SiCss" },
      { name: "Angular Material", icon: "SiAngular" },
    ],
  },
  {
    title: "Database",
    accent: "#10b981",
    skills: [
      { name: "SQL Server", icon: "DiMsqlServer" },
      { name: "Azure SQL", icon: "VscAzure" },
      { name: "SQL", icon: "TbDatabase" },
      { name: "EF Core", icon: "SiDotnet" },
    ],
  },
  {
    title: "Cloud & Data",
    accent: "#38bdf8",
    skills: [
      { name: "Microsoft Azure", icon: "VscAzure" },
      { name: "Azure Functions", icon: "VscAzure" },
      { name: "Blob Storage", icon: "VscAzure" },
      { name: "Azure DevOps", icon: "VscAzure" },
      { name: "Power BI", icon: "TbChartBar" },
      { name: "Microsoft Fabric", icon: "VscAzure" },
      { name: "Azure Data Factory", icon: "VscAzure" },
    ],
  },
  {
    title: "Tools & Platforms",
    accent: "#f59e0b",
    skills: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "Visual Studio", icon: "VscVscode" },
      { name: "VS Code", icon: "VscVscode" },
      { name: "Postman", icon: "SiPostman" },
      { name: "SSMS", icon: "DiMsqlServer" },
      { name: "Power Apps", icon: "VscAzure" },
      { name: "Agile / Scrum", icon: "TbRun" },
    ],
  },
];

export const experience = [
  {
    company: "TechStar Group",
    role: "Software Engineer · .NET Full Stack Developer",
    period: "December 2024 — Present",
    location: "Chennai, India",
    summary:
      "Building healthcare and enterprise applications across the .NET and Microsoft ecosystem, with a growing focus on Azure data and Power Platform solutions.",
    highlights: [
      "Developed features for DialCare, a patient appointment and booking platform, using ASP.NET Core Web API, .NET 8, Angular and SQL Server.",
      "Worked with Entity Framework, REST APIs and JWT-based authentication across the application stack.",
      "Built Azure Functions and integrated Azure Blob Storage for supporting data workflows.",
      "Contributed to internal enterprise apps and business intelligence work with Power Apps, Power BI and Microsoft Fabric.",
      "Handled API testing and debugging with Postman and SQL Server Management Studio as part of an Agile team.",
    ],
    tech: [".NET 8", "ASP.NET Core", "Angular", "SQL Server", "Azure", "Power BI"],
  },
  {
    company: "PALGenie Technologies",
    role: "GenAI Trainee",
    period: "May 2024 — November 2024",
    location: "Chennai, India",
    summary:
      "Worked on Python API development and early generative-AI service integrations.",
    highlights: [
      "Built a dashboard authentication API and supported backend integration work.",
      "Developed a document extraction API using Python, FastAPI and Azure Form Recognizer to return structured information from uploaded documents.",
    ],
    tech: ["Python", "FastAPI", "Azure Form Recognizer", "REST APIs"],
  },
];

export const education = [
  {
    institution: "Velammal Institute of Technology",
    degree: "Bachelor of Engineering — Computer Science and Engineering",
    university: "Anna University",
    period: "2020 — 2024",
    score: "CGPA: 8.65 / 10",
    location: "Thiruvallur, Tamil Nadu",
  },
];

export const certifications = [
  "Microsoft Certified: Fabric Analytics Engineer Associate",
  "Microsoft Certified: Power Platform Fundamentals (PL-900)",
  "Microsoft Certified: Azure Network Engineer Associate",
];

export const journeyTabs = ["Experience", "Education", "GitHub", "Resume"];

export const community = {
  organisation: "BHUMI Chennai",
  since: "2020",
  eyebrow: "Beyond the Code",
  heading: "More Than",
  headingAccent: "Code.",
  intro:
    "Since 2020 I've volunteered with BHUMI Chennai, working with students, volunteers and communities across the city. It has taught me more about ownership, patience and people than any technical project.",
  roles: [
    {
      title: "Zonal President",
      period: "Leadership",
      description:
        "Leading a zone of volunteers and coordinating education and community initiatives with the wider BHUMI Chennai team.",
    },
    {
      title: "CST Overall HR",
      period: "People & Operations",
      description:
        "Supporting volunteer engagement, coordination and the human side of running recurring community programmes.",
    },
    {
      title: "City Lead — Volunteer Management",
      period: "Chennai",
      description:
        "Helping manage volunteers across city-level activities, from onboarding and scheduling to on-ground event coordination.",
    },
    {
      title: "Volunteer",
      period: "Since 2020",
      description:
        "Taking part in educational initiatives, community outreach and festival programmes alongside a team that keeps showing up.",
    },
  ],
  initiatives: [
    {
      name: "Ignite",
      description:
        "Educational initiatives that bring students and volunteers together through learning, mentoring and exposure.",
    },
    {
      name: "Nakshatra",
      description:
        "A talent platform that gives young people a stage to discover and show what they can do.",
    },
    {
      name: "Ignite Fest",
      description:
        "A community festival connecting shelter homes, volunteers and participants through a day of activity and celebration.",
    },
  ],
  highlights: [
    { value: "25+", label: "shelter & community homes at Ignite Fest 2024" },
    { value: "900+", label: "participants at Ignite Fest 2024" },
    { value: "450+", label: "people fed during Daan Utsav" },
    { value: "50+", label: "children supported with eye check-ups" },
    { value: "100", label: "trees planted" },
  ],
};
