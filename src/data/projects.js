import { asset } from "../utils/asset";

export const featuredProjects = [
  "dial-care",
  "adf-to-fabric",
  "techstar-timesheet",
  "document-extraction-api",
  "aval-speak-listen",
  "greenden-storefront",
];

export const projectMeta = {
  "dial-care": {
    displayName: "Dial Care",
    category: "Healthcare Application",
    year: "2024 — Present",
    description:
      "A patient appointment and booking platform for scheduling care, built with an Angular front end and .NET APIs backed by SQL Server.",
    problem:
      "Patients need a clear, reliable way to book appointments, while the people managing schedules need the booking data to stay consistent across the application.",
    architecture:
      "Angular SPA → ASP.NET Core Web API → Entity Framework Core → SQL Server, with JWT-based authentication protecting patient and booking endpoints.",
    contribution:
      "Full-stack development across Angular screens, .NET 8 APIs, Entity Framework data access and SQL Server queries, with API testing and debugging in Postman.",
    tech: ["ASP.NET Core Web API", ".NET 8", "Angular", "SQL Server", "Entity Framework", "JWT"],
    tags: ["Healthcare", "Full Stack", ".NET"],
    features: [
      "Patient appointment and booking flows",
      "Angular application backed by REST APIs",
      "JWT-secured authentication",
      "SQL Server data access through Entity Framework",
    ],
    cover: asset("projects/dial-care.svg"),
    coverAlt: "Concept preview of the Dial Care appointment interface",
    private: true,
    html_url: null,
    homepage: null,
  },
  "adf-to-fabric": {
    displayName: "ADF to Microsoft Fabric",
    category: "Data Engineering",
    year: "2025",
    description:
      "Migration of Azure Data Factory pipelines and their associated data workflows into Microsoft Fabric.",
    problem:
      "Existing Azure Data Factory pipelines needed to move into a Fabric-based environment without losing the logic, dependencies or validation checks that made the workflows dependable.",
    architecture:
      "ADF activities and datasets assessed and mapped to Microsoft Fabric components, with SQL-based checks used to validate migrated outputs against the original workflows.",
    contribution:
      "Pipeline assessment, migration planning and validation, working through dependencies and comparing results at each stage.",
    tech: ["Azure Data Factory", "Microsoft Fabric", "Azure", "SQL"],
    tags: ["Data Engineering", "Migration", "Microsoft Fabric"],
    features: [
      "Pipeline and activity assessment",
      "Migration planning across data workflows",
      "SQL-based validation of migrated outputs",
      "Dependency and workflow mapping",
    ],
    cover: asset("projects/adf-fabric.svg"),
    coverAlt: "Concept preview of an Azure Data Factory to Microsoft Fabric migration",
    private: true,
    html_url: null,
    homepage: null,
  },
  "techstar-timesheet": {
    displayName: "TechStar Timesheet",
    category: "Business Application",
    year: "2025",
    description:
      "A timesheet management solution built with Power Apps, SharePoint and Power Fx for employee and manager workflows.",
    problem:
      "Teams needed a structured way to assign tasks, record time and review entries without maintaining a separate custom application stack.",
    architecture:
      "Power Apps canvas app → SharePoint lists as the data layer → Power Fx logic for validation and workflow, with dashboards and CSV exports for reporting.",
    contribution:
      "Built the Power Apps experience, task and timesheet workflows, dashboard views and CSV export support.",
    tech: ["Power Apps", "SharePoint", "Power Fx", "Power Automate"],
    tags: ["Business App", "Power Platform", "Low Code"],
    features: [
      "Employee task assignments",
      "Timesheet entry workflows",
      "Manager dashboards",
      "CSV exports",
    ],
    cover: asset("projects/timesheet.svg"),
    coverAlt: "Concept preview of the TechStar timesheet dashboard",
    private: true,
    html_url: null,
    homepage: null,
  },
  "document-extraction-api": {
    displayName: "Document Extraction API",
    category: "AI / Backend",
    year: "2024",
    description:
      "A Python API that extracts structured information from uploaded documents using Azure Form Recognizer.",
    problem:
      "Documents arrive in inconsistent formats, and downstream systems need structured fields rather than raw file contents.",
    architecture:
      "FastAPI endpoint receives a document, sends it to Azure Form Recognizer, normalises the recognised fields and returns a structured JSON response.",
    contribution:
      "Developed the FastAPI service and integrated Azure Form Recognizer to return structured document data.",
    tech: ["Python", "FastAPI", "Azure Form Recognizer", "REST APIs"],
    tags: ["AI", "Backend", "Document Processing"],
    features: [
      "Document upload endpoint",
      "Azure Form Recognizer integration",
      "Structured JSON responses",
      "API-based document processing",
    ],
    cover: asset("projects/document-api.svg"),
    coverAlt: "Concept preview of a document extraction API",
    private: true,
    html_url: null,
    homepage: null,
  },
  "aval-speak-listen": {
    displayName: "Aval Speak & Listen",
    category: "AI Application",
    year: "2025",
    description:
      "A voice-first personal assistant that creates tasks through spoken commands and keeps them in a simple daily workspace.",
    problem:
      "Capturing a task should not require opening a form and typing. Aval turns a spoken thought into a task while keeping the interaction lightweight.",
    architecture:
      "React and TypeScript front end built with Vite, Tailwind CSS and shadcn/ui components. The browser Web Speech API handles speech recognition and synthesis, while tasks are stored locally in the browser.",
    contribution:
      "Built the voice assistant interface, task creation and task list flows, focus timer and local persistence.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Web Speech API"],
    tags: ["AI Application", "Voice", "Frontend"],
    features: [
      "Voice-driven task creation using the browser Web Speech API",
      "Task list with complete and delete actions",
      "25-minute focus timer with a spoken completion cue",
      "Tasks persisted in localStorage",
    ],
    cover: asset("projects/aval.svg"),
    coverAlt: "Concept preview of the Aval voice assistant",
    private: false,
    html_url: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
    homepage: null,
  },
  "greenden-storefront": {
    displayName: "Greenden",
    category: "E-Commerce Storefront",
    year: "2024",
    description:
      "A responsive plant-shop storefront built with HTML, CSS and a small amount of interaction — a front-end e-commerce exercise.",
    problem:
      "A small plant store needs an inviting product-first landing experience that works cleanly on phones and desktops.",
    architecture:
      "Static HTML5 and CSS3 with Font Awesome icons and a responsive layout. This project is front-end only; it does not include a checkout or backend.",
    contribution:
      "Designed and built the responsive storefront, product sections, testimonials and newsletter area.",
    tech: ["HTML5", "CSS3", "Font Awesome", "Responsive Design"],
    tags: ["E-Commerce", "Frontend", "Static Site"],
    features: [
      "Responsive plant-shop storefront",
      "Product and best-seller sections",
      "Testimonial and newsletter areas",
      "Front-end only, no checkout backend",
    ],
    cover: asset("projects/greenden.svg"),
    coverAlt: "Concept preview of the Greenden plant storefront",
    private: false,
    html_url: "https://github.com/ADHAVANTSB/Agreeny.github.co",
    homepage: null,
  },
};
