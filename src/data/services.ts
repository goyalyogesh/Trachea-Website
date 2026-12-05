export const services = [
  { number: '01', title: 'Websites that work harder.', description: 'Distinctive digital experiences that make your business easier to discover, understand, and connect with.', tags: ['Business websites', 'Web platforms', 'UI / UX design'], type: 'web' as const },
  { number: '02', title: 'Applications built around you.', description: 'Custom web and mobile applications that turn complex workflows into intuitive, dependable tools.', tags: ['Web applications', 'Mobile apps', 'API integrations'], type: 'app' as const },
  { number: '03', title: 'AI with a real purpose.', description: 'Intelligent tools that put your knowledge to work, reduce repetitive tasks, and help your team do more.', tags: ['AI assistants', 'Workflow automation', 'Knowledge systems'], type: 'ai' as const },
];

export const aiSolutions = [
  { id: 'knowledge', label: 'Connected knowledge', title: 'Your knowledge. Ready to work.', description: 'Make scattered documents and business information easier to use. We build AI-powered knowledge tools that help teams find relevant answers, with source references and access controls designed into the experience.', input: 'Documents + business knowledge', middle: 'Retrieval + intelligence', output: 'Answers with context', note: 'Designed for your information, your team, and your workflows.' },
  { id: 'automation', label: 'Smarter workflows', title: 'Less repetition. More momentum.', description: 'Connect the tools you already use with intelligent workflows. From document processing to internal task routing, we help identify where automation can save effort—with human review where it matters.', input: 'Tasks + connected tools', middle: 'Intelligent orchestration', output: 'Actionable results', note: 'Human oversight stays part of the system, not an afterthought.' },
  { id: 'assistants', label: 'Custom AI assistants', title: 'An assistant that knows your business.', description: 'Give customers and colleagues a more useful way to interact with your business. We build tailored assistants around your content, processes, and brand, with clear boundaries and thoughtful escalation.', input: 'Your content + guidelines', middle: 'Conversational intelligence', output: 'Helpful interactions', note: 'Purpose-built assistance. Not a generic chatbot bolted on.' },
];

export const process = [
  { number: '01', title: 'Understand before we build.', description: 'We get close to your goals, your users, and the problem worth solving. Together, we define a focused scope and a practical roadmap.', label: 'DISCOVERY & STRATEGY' },
  { number: '02', title: 'Make the complex feel simple.', description: 'We map the experience and shape the interface. Prototypes help us validate the direction before committing to development.', label: 'DESIGN & VALIDATION' },
  { number: '03', title: 'Build with intent.', description: 'We engineer your solution with maintainability, security, and performance in mind. Regular check-ins keep you part of the process.', label: 'DEVELOPMENT & TESTING' },
  { number: '04', title: 'Launch. Learn. Keep improving.', description: 'We support deployment, handover, and the next iteration. Your product gets a solid foundation and a clear path forward.', label: 'DELIVERY & EVOLUTION' },
];
