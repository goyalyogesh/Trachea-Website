export type ServiceIcon = 'web' | 'mobile' | 'dashboard' | 'ai' | 'whatsapp' | 'video' | 'rag' | 'enterprise' | 'agents';

export type Service = {
  slug: string;
  icon: ServiceIcon;
  name: string;
  headline: string;
  summary: string;
  tags: string[];
  intro: string;
  problems: string[];
  included: string[];
  example: string;
  /** Optional page title (under ~60 characters) and search phrase for the page description. */
  seoTitle?: string;
  seoPhrase?: string;
  /** Enterprise-scale example shown next to the small-business one. */
  enterpriseExample?: string;
};

export const services: Service[] = [
  {
    "slug": "websites",
    "icon": "web",
    "name": "Websites",
    "headline": "Websites that bring in customers.",
    "summary": "A clear, fast website that helps people find your business, trust it and get in touch.",
    "tags": [
      "Business websites",
      "Mobile friendly",
      "Search basics"
    ],
    "intro": "For small businesses that need to look credible and be easy to contact, and for larger companies that need fast, accessible, multi-page or multilingual sites that scale.",
    "problems": [
      "People search for your business and find little or nothing.",
      "Your current site is hard to read on a phone.",
      "Customers cannot quickly find your hours, prices, services or number."
    ],
    "included": [
      "Page structure and design built around your business",
      "Layouts for phones, tablets and desktops",
      "Call, WhatsApp, directions and enquiry buttons",
      "Page titles, descriptions and sitemap so search engines can read the site",
      "Help with your domain and hosting setup"
    ],
    "example": "A restaurant site with the menu, opening hours, directions and a button to message about a table.",
    "enterpriseExample": "A corporate site in several languages with a shared design system, an editing workflow and strong accessibility and performance."
  },
  {
    "slug": "mobile-apps",
    "icon": "mobile",
    "name": "Mobile apps",
    "headline": "Apps your customers can keep in their pocket.",
    "summary": "Android and iOS apps for ordering, booking, loyalty and day-to-day work.",
    "tags": [
      "Android",
      "iOS",
      "Store submission"
    ],
    "intro": "For businesses of any size whose customers or staff come back often: from a shop loyalty app to a field-service or customer app used across a large organisation.",
    "problems": [
      "Orders and bookings arrive by phone call and get missed.",
      "Regular customers have no easy way to come back to you.",
      "Staff in the field rely on paper or scattered messages."
    ],
    "included": [
      "Screens you can review before development starts",
      "Apps for Android and iOS",
      "Connection to your existing tools where they allow it",
      "Help preparing the Google Play and App Store listings",
      "Updates and fixes agreed with you after launch"
    ],
    "example": "A shop loyalty app where customers see offers and collect points.",
    "enterpriseExample": "A staff or customer app rolled out to thousands of users, with single sign-on and an admin console."
  },
  {
    "slug": "web-apps",
    "icon": "dashboard",
    "name": "Web apps",
    "headline": "Tools that replace spreadsheets and paper.",
    "summary": "Booking systems, customer portals and dashboards that run in the browser.",
    "tags": [
      "Dashboards",
      "Customer portals",
      "Booking systems"
    ],
    "intro": "For small businesses that have outgrown spreadsheets, and for enterprises that need internal tools, portals and dashboards connected to existing systems.",
    "problems": [
      "The same details get typed in more than once.",
      "You cannot see today’s jobs, orders or appointments in one place.",
      "Customers have to call to check the status of something."
    ],
    "included": [
      "Mapping of how your work happens today",
      "Sign-in and access suited to your team",
      "Screens for the records you manage, such as jobs, bookings or orders",
      "Reports and exports you need",
      "Handover and support"
    ],
    "example": "A plumbing job board showing new requests, who is assigned and what is finished.",
    "enterpriseExample": "A customer or partner portal with role-based access, audit trails and reporting, connected to your ERP or CRM."
  },
  {
    "slug": "ai-integration",
    "icon": "ai",
    "name": "AI integration",
    "headline": "AI that does a real job in your business.",
    "summary": "Assistants and automations that answer common questions and cut repetitive work.",
    "tags": [
      "Assistants",
      "Automation",
      "Your own information"
    ],
    "intro": "For owners who answer the same questions all day, and for enterprise teams adding AI to existing products, support and operations.",
    "problems": [
      "Staff repeat the same answers about prices, hours and services.",
      "Useful information is buried in documents and inboxes.",
      "Routine follow-ups are forgotten."
    ],
    "included": [
      "A review of which tasks are worth automating",
      "Assistants that answer from information you approve",
      "Workflows connecting the tools you already use",
      "Hand-off to a person when the assistant should not answer",
      "Testing with your real questions before it goes live"
    ],
    "example": "A law office assistant that collects the basics of a new enquiry and passes it to staff, without giving legal advice.",
    "enterpriseExample": "An internal assistant for a large team that drafts replies and summarises documents, with logging and human review before anything is sent.",
    "seoTitle": "AI integration services — Trachea",
    "seoPhrase": "AI integration services for small business and enterprise"
  },
  {
    "slug": "whatsapp-integration",
    "icon": "whatsapp",
    "name": "WhatsApp integration",
    "headline": "Meet customers where they already message.",
    "summary": "Put WhatsApp on your website, and automate replies, bookings and order messages.",
    "tags": [
      "Click to chat",
      "Automated replies",
      "Bookings and orders"
    ],
    "intro": "For businesses whose customers prefer a message to a phone call.",
    "problems": [
      "Messages arrive after hours and wait until morning.",
      "Orders and bookings get lost in long chats.",
      "Reminders are sent by hand, or not at all."
    ],
    "included": [
      "WhatsApp buttons on your website and listings",
      "WhatsApp Business setup help",
      "Automated answers to common questions",
      "Booking, order and reminder messages",
      "Hand-off to your team for anything else. Automated messaging is subject to WhatsApp’s business rules and fees."
    ],
    "example": "A convenience store that replies with opening hours and takes a pickup order."
  },
  {
    "slug": "digital-ad-clips",
    "icon": "video",
    "name": "Digital ad clips",
    "headline": "Short videos that show what you offer.",
    "summary": "Short clips for social media and video platforms that promote your offers and services.",
    "tags": [
      "Reels",
      "YouTube",
      "Facebook"
    ],
    "intro": "For local businesses that want to advertise online without organising a full video production.",
    "problems": [
      "Your social pages are quiet or only have still photos.",
      "You have an offer or event and nothing to show it with.",
      "Each platform wants a different shape of video."
    ],
    "included": [
      "A short script and idea you approve first",
      "Editing with your photos, footage and branding",
      "Captions so the clip works with sound off",
      "Versions sized for the platforms you use"
    ],
    "example": "A 15-second clip announcing a restaurant’s weekend special."
  }  ,
  {
    "slug": "rag-knowledge-assistants",
    "icon": "rag",
    "name": "RAG & knowledge assistants",
    "headline": "Answers from your own documents, with sources.",
    "summary": "Retrieval-augmented generation (RAG) assistants that search your documents, wikis and data and answer with references.",
    "tags": [
      "RAG",
      "Document search",
      "Source citations"
    ],
    "intro": "For teams whose knowledge is spread across PDFs, wikis, tickets and inboxes, from a small office with a policy folder to an enterprise with millions of documents.",
    "problems": [
      "People spend hours searching for the right policy, contract or past answer.",
      "General chatbots make up answers that are not in your documents.",
      "Sensitive documents cannot be sent to a public AI tool."
    ],
    "included": [
      "Review of your sources and who may see what",
      "Ingestion and indexing of documents, sites and databases",
      "Answers that cite the passages they came from",
      "Permission-aware search so people only get what they may see",
      "Evaluation on your real questions, plus monitoring after launch",
      "Deployment in your own cloud or private environment where required"
    ],
    "example": "A clinic assistant that answers staff questions from its own procedures and links to the page.",
    "enterpriseExample": "A company-wide knowledge assistant over contracts, policies and support history, honouring existing access controls and logging every answer.",
    "seoTitle": "RAG development & knowledge assistants — Trachea",
    "seoPhrase": "RAG development and enterprise AI knowledge assistants"
  },
  {
    "slug": "ai-agents-automation",
    "icon": "agents",
    "name": "AI agents & automation",
    "headline": "Workflows that run themselves, with people in control.",
    "summary": "Custom AI agents and automations that handle routine steps across your tools and hand off to a person when needed.",
    "tags": [
      "AI agents",
      "Workflow automation",
      "Human review"
    ],
    "intro": "For businesses that lose time to repetitive, multi-step work such as intake, document handling, approvals and reporting.",
    "problems": [
      "The same steps are repeated by hand across several tools.",
      "Documents and emails need sorting before anyone can act on them.",
      "Automation attempts broke because nobody could see what they did."
    ],
    "included": [
      "Mapping of the process and where automation is safe",
      "Agents connected to your CRM, email, databases and internal APIs",
      "Approval steps and human review where the risk is high",
      "Logs and dashboards showing what the agent did and why",
      "Testing, rollout in stages and ongoing tuning"
    ],
    "example": "An agent that reads incoming enquiries, fills in the booking system and flags unusual requests to staff.",
    "enterpriseExample": "A document-processing agent for claims or invoices that extracts fields, checks rules, routes exceptions and records an audit trail.",
    "seoTitle": "AI agents & workflow automation — Trachea",
    "seoPhrase": "custom AI agents and workflow automation for business"
  },
  {
    "slug": "enterprise-software",
    "icon": "enterprise",
    "name": "Enterprise software",
    "headline": "Custom software built for scale, security and integration.",
    "summary": "Custom platforms, integrations and modernisation for larger organisations, built to fit your security and compliance needs.",
    "tags": [
      "Custom platforms",
      "Integrations",
      "Modernisation"
    ],
    "intro": "For larger organisations that need software that connects to existing systems, meets security reviews and keeps running as usage grows.",
    "problems": [
      "Critical systems do not talk to each other.",
      "Legacy software is slow to change and hard to support.",
      "Off-the-shelf tools do not fit your process or security rules."
    ],
    "included": [
      "Discovery, architecture and a phased delivery plan",
      "Integration with ERP, CRM, identity providers and internal APIs",
      "Single sign-on, role-based access and audit logging",
      "Cloud, private-cloud or on-premises deployment",
      "Testing, documentation and handover to your team",
      "Support agreements with defined response times"
    ],
    "example": "A secure internal platform that replaces several spreadsheets and email chains for a department.",
    "enterpriseExample": "A phased modernisation of a legacy system into a maintainable web platform with APIs, SSO and monitoring.",
    "seoTitle": "Custom enterprise software development — Trachea",
    "seoPhrase": "custom enterprise software development and system integration"
  }
];

export const findService = (slug: string | undefined) => services.find(service => service.slug === slug);

export const aiSolutions = [
  { id: 'knowledge', label: 'Connected knowledge', title: 'Your knowledge. Ready to work.', description: 'Make scattered documents and business information easier to use. We build AI-powered knowledge tools that help teams find relevant answers, with source references and access controls designed into the experience.', input: 'Documents + business knowledge', middle: 'Retrieval + intelligence', output: 'Answers with context', note: 'Designed for your information, your team, and your workflows.' },
  { id: 'automation', label: 'Smarter workflows', title: 'Less repetition. More momentum.', description: 'Connect the tools you already use with intelligent workflows. From document processing to internal task routing, we help identify where automation can save effort—with human review where it matters.', input: 'Tasks + connected tools', middle: 'Intelligent orchestration', output: 'Actionable results', note: 'Human oversight stays part of the system, not an afterthought.' },
  { id: 'assistants', label: 'Custom AI assistants', title: 'An assistant that knows your business.', description: 'Give customers and colleagues a more useful way to interact with your business. We build tailored assistants around your content, processes, and brand, with clear boundaries and thoughtful escalation.', input: 'Your content + guidelines', middle: 'Conversational intelligence', output: 'Helpful interactions', note: 'Purpose-built assistance. Not a generic chatbot bolted on.' },
];

export const process = [
  { number: '01', title: 'Understand before we build.', description: 'We get close to your goals, your users, and the problem worth solving. For larger projects this includes workshops with your stakeholders and a security and architecture review.', label: 'DISCOVERY & STRATEGY' },
  { number: '02', title: 'Make the complex feel simple.', description: 'We map the experience and shape the interface. Prototypes help us validate the direction before committing to development.', label: 'DESIGN & VALIDATION' },
  { number: '03', title: 'Build with intent.', description: 'We engineer your solution with maintainability, security, and performance in mind. Regular check-ins keep you part of the process.', label: 'DEVELOPMENT & TESTING' },
  { number: '04', title: 'Launch. Learn. Keep improving.', description: 'We support deployment, handover, and the next iteration, with phased rollouts and support agreements for larger organisations.', label: 'DELIVERY & EVOLUTION' },
];
