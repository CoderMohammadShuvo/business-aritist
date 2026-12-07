export type JourneyId = "business" | "startup" | "manufacturing" | "education" | "institution" | "partner";

export const journeys: { id: JourneyId; title: string; text: string; tag: string; focus: string[]; product: string; cta: string }[] = [
  { id: "business", title: "I run a business", text: "Modernize operations, automate processes and scale.", tag: "Business owner", focus: ["Workflow automation", "Connected ERP & CRM", "Management reporting", "Customer experience"], product: "Magic Funnel", cta: "Plan your modernization" },
  { id: "startup", title: "I'm building a startup", text: "Validate, design and launch digital products.", tag: "Founder", focus: ["Product strategy", "MVP engineering", "SaaS architecture", "Go-to-market funnels"], product: "Magic Funnel", cta: "Shape your product" },
  { id: "manufacturing", title: "I manage manufacturing", text: "Connect production, inventory and management.", tag: "Manufacturing", focus: ["Production visibility", "Inventory management", "Quality and compliance", "Connected ERP/MES/WMS"], product: "RMG Go", cta: "Map your factory's next step" },
  { id: "education", title: "I lead an institution", text: "Build connected education and institutional systems.", tag: "Education", focus: ["Digital campus", "Student management", "AI-assisted learning", "LMS integration"], product: "Porashona", cta: "Design your digital campus" },
  { id: "institution", title: "I represent an organization", text: "Explore enterprise and public-sector transformation.", tag: "Institutional", focus: ["Enterprise systems", "Digital public services", "Governance & security", "Delivery capability"], product: "RMG Go", cta: "Discuss your programme" },
  { id: "partner", title: "I need a technology partner", text: "Extend your team with strategy and engineering.", tag: "Technology partner", focus: ["Fractional CTO", "Dedicated engineering", "AI integration", "Cloud & DevOps"], product: "Magic Funnel", cta: "Extend your team" },
];

export const problems = [
  { id: "manual", title: "Manual workflows", short: "Too much repetitive work", looks: "Teams copy data between spreadsheets, chase approvals by email and rebuild the same reports every week.", impact: "Hours lost every week, more errors, and talented people stuck on low-value work.", approach: "We map the real process, remove steps, then automate what's left with AI-assisted workflows.", solution: "AI & Business Automation" },
  { id: "disconnected", title: "Disconnected systems", short: "Information everywhere", looks: "Sales, finance and operations each use their own tools that never talk to each other.", impact: "Teams repeatedly enter information, reports become inconsistent, and decisions slow down.", approach: "We design one data backbone and integrate ERP, CRM and operations around it.", solution: "Integrated ERP, CRM, automation and business intelligence" },
  { id: "visibility", title: "Limited visibility", short: "No clear business insights", looks: "Leaders wait days for numbers, and every department reports a different version of the truth.", impact: "Reactive decisions, missed signals and slow responses to customers and markets.", approach: "We define the metrics that matter and build live dashboards on trusted data.", solution: "Business intelligence & reporting" },
  { id: "team", title: "Team inefficiency", short: "People and processes misaligned", looks: "Responsibilities are unclear, handovers break and tools don't fit how people actually work.", impact: "Delays, frustration and growth that depends on a few overloaded people.", approach: "We redesign roles, handovers and tools together so the process fits the team.", solution: "Strategy & Consulting with Design & Experience" },
  { id: "legacy", title: "Legacy technology", short: "Systems holding you back", looks: "Old software that's slow, insecure and impossible to change without breaking something.", impact: "Rising maintenance costs, security risk and features you can't ship.", approach: "We modernize step by step, keeping the business running while systems move to the cloud.", solution: "Software Engineering and Cloud & Infrastructure" },
  { id: "growth", title: "Growth bottlenecks", short: "Scaling feels difficult", looks: "Every new customer or location adds more manual work instead of more margin.", impact: "Growth stalls, quality drops and costs rise faster than revenue.", approach: "We build scalable systems and growth funnels so volume doesn't mean chaos.", solution: "Digital Growth with scalable platforms" },
];

export const beforeAfter: [string, string][] = [
  ["Manual processes", "Intelligent automation"],
  ["Disconnected tools", "Connected ecosystem"],
  ["Fragmented data", "Unified intelligence"],
  ["Reactive decisions", "Data-informed decisions"],
  ["Difficult scaling", "Scalable infrastructure"],
  ["Isolated departments", "Connected operations"],
];

export const services = [
  { n: "01", title: "Strategy & Consulting", text: "Business analysis, digital roadmaps, technology consulting and fractional CTO services." },
  { n: "02", title: "Design & Experience", text: "Brand identity, UI/UX, digital experiences and product design." },
  { n: "03", title: "Software & Product Engineering", text: "SaaS, web applications, mobile products, ERP, CRM and enterprise platforms." },
  { n: "04", title: "AI & Business Automation", text: "AI workflows, business process automation, agents and intelligent integrations." },
  { n: "05", title: "Cloud & Infrastructure", text: "Cloud architecture, DevOps, databases, integrations and scalable systems." },
  { n: "06", title: "Digital Growth", text: "SEO, content, marketing technology, conversion and growth systems." },
];

export const industries = [
  { id: "manufacturing", title: "Manufacturing & RMG", text: "Production visibility, ERP, inventory, quality, supply chains and intelligent manufacturing.", challenges: ["Real-time line visibility", "Buyer & order tracking", "Inventory accuracy"] },
  { id: "education", title: "Education", text: "Digital campuses, AI learning, LMS, student management and institutional infrastructure.", challenges: ["Student lifecycle", "Learning outcomes", "Administrative load"] },
  { id: "finance", title: "Finance & Business", text: "Accounting, finance automation, SaaS, reporting and business management systems.", challenges: ["Close cycles", "Reporting accuracy", "Compliance"] },
  { id: "logistics", title: "Logistics & Retail", text: "Inventory, POS, order management, warehouse and delivery systems.", challenges: ["Stock visibility", "Order fulfilment", "Last-mile delivery"] },
  { id: "government", title: "Government & Institutions", text: "Digital public services, institutional systems, workflow modernization and information infrastructure.", challenges: ["Citizen services", "Paper-based workflows", "Data governance"] },
  { id: "startups", title: "Startups & Technology", text: "MVP development, SaaS platforms, product strategy and technology partnerships.", challenges: ["Time to market", "Scalable architecture", "Product-market fit"] },
];

export type ProductStatus = "Beta" | "MVP" | "In development";
export const products: { id: string; category: string; name: string; tagline: string; text: string; status: ProductStatus; audience: string; features: string[] }[] = [
  { id: "magic-funnel", category: "SaaS Product", name: "Magic Funnel", tagline: "Build. Launch. Convert.", text: "A funnel-building platform that helps businesses create landing pages, sales funnels and digital customer journeys.", status: "Beta", audience: "Marketers, founders and growing businesses", features: ["Drag-and-drop landing pages", "Multi-step sales funnels", "Conversion analytics", "Lead capture & follow-up"] },
  { id: "rmg-go", category: "Industry Platform", name: "RMG Go", tagline: "From Buyer to CEO.", text: "An AI-powered manufacturing operating system connecting business workflows, production, inventory, operations and management intelligence.", status: "MVP", audience: "Garment and apparel manufacturers", features: ["Buyer & order management", "Production line tracking", "Inventory & materials", "Management dashboards"] },
  { id: "porashona", category: "EdTech Product", name: "Porashona", tagline: "A smarter way to learn.", text: "An AI-powered learning experience built around educational content, student support and personalized learning.", status: "In development", audience: "Students, schools and universities", features: ["AI study companion", "Personalized learning paths", "Content library", "Progress insights"] },
  { id: "labs", category: "Future Labs", name: "Future Labs", tagline: "What we're exploring next.", text: "Research and early prototypes in AI agents, business intelligence and industry platforms. Not publicly available.", status: "In development", audience: "Partners and early collaborators", features: ["AI business agents", "Decision intelligence", "Industry data platforms", "Partner pilots"] },
];

export const work = [
  { title: "Connected manufacturing operations", kind: "Product Portfolio", filter: "Manufacturing", text: "Building RMG Go to link buyer orders, production lines and management reporting in one platform.", role: "Product owner & engineering" },
  { title: "Funnel platform for growing businesses", kind: "Product Portfolio", filter: "SaaS Products", text: "Designing and engineering Magic Funnel, a self-serve platform for landing pages and sales funnels.", role: "Product design & engineering" },
  { title: "Enterprise ERP modernization", kind: "Founder & Leadership Experience", filter: "Enterprise Systems", text: "Leadership experience delivering ERP and workflow systems across finance and operations teams.", role: "Technical leadership" },
  { title: "AI-assisted learning experience", kind: "Product Portfolio", filter: "Education", text: "Prototyping Porashona's AI study companion and personalized learning paths.", role: "Product strategy & AI" },
  { title: "Business process automation", kind: "Founder & Leadership Experience", filter: "AI & Automation", text: "Experience automating reporting and approval workflows for operations-heavy organizations.", role: "Solution architecture" },
  { title: "Financial reporting platform", kind: "Founder & Leadership Experience", filter: "Finance", text: "Experience building reporting and accounting systems for business management.", role: "Engineering leadership" },
];

export const method = [
  { title: "Discover", text: "Understand your business, people, processes and challenges.", deliverables: ["Stakeholder interviews", "Process maps", "Opportunity assessment"] },
  { title: "Design", text: "Define the strategy, architecture, experience and transformation roadmap.", deliverables: ["Transformation roadmap", "Solution architecture", "UX prototypes"] },
  { title: "Build", text: "Engineer the products, systems, automation and infrastructure.", deliverables: ["Working software in sprints", "Integrations", "Automated tests"] },
  { title: "Transform", text: "Integrate the solutions into real operations and workflows.", deliverables: ["Rollout plan", "Team training", "Data migration"] },
  { title: "Scale", text: "Optimize, monitor, improve and support continuous growth.", deliverables: ["Performance monitoring", "Improvement backlog", "Ongoing support"] },
];

export const insights = [
  { cat: "Business Transformation", title: "Why disconnected systems limit business growth", mins: 6 },
  { cat: "AI & Automation", title: "Where should a company start with AI automation?", mins: 8 },
  { cat: "Software Engineering", title: "Building scalable SaaS products", mins: 7 },
  { cat: "Enterprise Technology", title: "ERP vs custom business software", mins: 9 },
  { cat: "Industry Insights", title: "The future of intelligent manufacturing", mins: 6 },
  { cat: "Digital Growth", title: "Building a connected digital sales system", mins: 5 },
];

// ---------- Homepage redesign ----------
export const heroCapabilities = ["Strategy", "UX & Brand", "SaaS", "ERP & CRM", "AI Agents", "Automation", "Cloud", "Data & BI", "Growth"];

export const advantage = [
  { n: "01", key: "Design", title: "Design that thinks in systems.", text: "Brand, UX and product design built around how your business actually runs — not just how it looks.", mock: "design" },
  { n: "02", key: "Engineering", title: "Engineering that scales.", text: "SaaS, web, mobile, ERP and enterprise platforms built on clean, cloud-ready architecture.", mock: "code" },
  { n: "03", key: "Intelligence", title: "Intelligence built in.", text: "AI agents, automated workflows and integrations that take repetitive work off your team.", mock: "ai" },
  { n: "04", key: "Transformation", title: "One connected business.", text: "Everything joined into a single system with live insight, so decisions move as fast as you do.", mock: "dashboard" },
] as const;

export const roadStops = [
  { title: "Strategy", text: "We understand your business, find the real bottlenecks and agree a roadmap." },
  { title: "Design", text: "Experiences, workflows and architecture designed around your people." },
  { title: "Engineering", text: "Working software shipped in short, visible sprints." },
  { title: "AI & Automation", text: "Repetitive work handed to intelligent workflows and agents." },
  { title: "Deployment", text: "Rolled out into real operations with training and data migration." },
  { title: "Growth", text: "Monitored, improved and scaled as your business grows." },
];

export const ventures = [
  { title: "Digital Ventures", text: "Owned products and platforms", detail: "Magic Funnel · RMG Go · Porashona" },
  { title: "Technology & Delivery", text: "Engineering and implementation", detail: "Software · AI · ERP · Cloud" },
  { title: "Strategic Ventures", text: "Future businesses and partnerships", detail: "New industries · New opportunities" },
  { title: "Innovation", text: "Research and emerging solutions", detail: "AI · Business intelligence · R&D" },
];

export const experienceTypes = [
  { title: "Business Artist Projects", text: "Work contracted and delivered by Business Artist." },
  { title: "Founder & Leadership Experience", text: "Work completed through our founders' previous roles and ventures." },
  { title: "Product Portfolio", text: "Products owned, operated or developed by our product ventures." },
];

export const buildOptions = ["A SaaS product", "An ERP or business system", "AI & automation", "A digital campus", "A growth system", "Something else"];
