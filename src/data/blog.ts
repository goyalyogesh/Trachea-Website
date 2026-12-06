export type Post = {
  slug: string;
  title: string;
  description: string;
  published: string;
  readMinutes: number;
  tag: string;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: 'what-is-rag',
    title: 'What is RAG, and does your business need it?',
    description: 'A plain-language guide to retrieval-augmented generation (RAG): how it lets an AI assistant answer from your own documents, when it helps and when it does not.',
    published: '2026-12-06',
    readMinutes: 5,
    tag: 'AI',
    intro: 'RAG stands for retrieval-augmented generation. In plain terms, it is a way to make an AI assistant answer from your own documents instead of from whatever it learned in general.',
    sections: [
      {
        heading: 'How RAG works',
        paragraphs: [
          'When someone asks a question, the system first searches your documents, such as policies, contracts, manuals, help articles or past tickets, and pulls out the passages most likely to contain the answer. It then gives those passages to the AI model and asks it to answer using only that material.',
          'Because the answer is built from your sources, it can point to where it came from. That makes it easier for a person to check, and it reduces the chance of the assistant inventing something.',
        ],
      },
      {
        heading: 'How it differs from a generic chatbot',
        bullets: [
          'A generic chatbot answers from general knowledge. It does not know your prices, policies or procedures.',
          'A RAG assistant answers from your approved content and can show the source passage.',
          'Your content can be updated without retraining a model: you change the document, and the next answer reflects it.',
        ],
      },
      {
        heading: 'When RAG is a good fit',
        bullets: [
          'People spend real time searching for answers that already exist in documents.',
          'The same questions come up repeatedly from staff or customers.',
          'Answers need to be traceable to a source, as in legal, finance, healthcare or compliance work.',
          'Information changes often, so a fixed set of FAQ answers goes stale.',
        ],
      },
      {
        heading: 'When it is not',
        paragraphs: [
          'If you have a handful of questions and a short FAQ page, a well-written FAQ is cheaper and good enough. RAG also will not fix poor or contradictory source documents: the assistant can only be as clear as what it reads.',
        ],
      },
      {
        heading: 'What to settle before you build',
        bullets: [
          'Which documents are the source of truth, and who keeps them current.',
          'Who may see what. A good system respects existing access rules so people only get answers from documents they are allowed to read.',
          'Where the data lives. Some organisations need the system to run in their own cloud or private environment.',
          'How you will judge quality. Test with real questions from your team before launch, and keep checking afterwards.',
          'When the assistant should hand over to a person instead of answering.',
        ],
      },
      {
        heading: 'A sensible way to start',
        paragraphs: [
          'Pick one team and one set of documents, for example a support team and its help centre, or HR and its policies. Build a small pilot, measure whether it saves time and gives correct answers, then widen it. That keeps risk low and gives you evidence before a larger rollout.',
        ],
      },
    ],
  },
  {
    slug: 'ai-for-small-business-where-to-start',
    title: 'AI for a small business: where to start without wasting money',
    description: 'Practical places a small business can use AI today, such as answering common questions, drafting replies and handling bookings, and how to choose the first project.',
    published: '2026-12-06',
    readMinutes: 5,
    tag: 'AI',
    intro: 'You do not need a big budget or a technical team to benefit from AI. The trick is to start with one repetitive task that costs you time every week, not with the technology itself.',
    sections: [
      {
        heading: 'Start with the time sink',
        paragraphs: [
          'List the tasks that you or your staff repeat every day: answering the same customer questions, typing details from a message into another system, sending reminders, writing first drafts of replies. Pick the one that is most frequent and least risky. That is your first project.',
        ],
      },
      {
        heading: 'Four places AI often helps',
        bullets: [
          'Answering common questions about hours, prices, services and availability, in your website or WhatsApp.',
          'Booking and order messages that collect the details and pass them to your team.',
          'Drafting replies, summaries and follow-ups that a person reviews before sending.',
          'Finding information in your own documents, such as price lists, procedures or contracts.',
        ],
      },
      {
        heading: 'Keep a person in the loop',
        paragraphs: [
          'An assistant should handle the routine and hand the rest to you. For anything involving money, legal advice, health or a complaint, the assistant should collect the details and pass the conversation to a person rather than guess. Decide those boundaries before you build.',
        ],
      },
      {
        heading: 'Use your own information',
        paragraphs: [
          'The most useful assistants answer from information you approve, not from the internet at large. Gather your price list, opening hours, policies and common answers in one place first. The clearer that material is, the better the assistant will be.',
        ],
      },
      {
        heading: 'Test with real questions',
        paragraphs: [
          'Before going live, run the assistant against real questions from your inbox or messages. Fix the answers that are wrong or unclear, and keep checking after launch, because customers will always ask something new.',
        ],
      },
      {
        heading: 'Questions to ask any provider',
        bullets: [
          'What exactly will it do, and what will it hand over to a person?',
          'Where does my information go, and who can see it?',
          'What are the ongoing costs, including messaging or usage fees?',
          'How will we measure whether it is working?',
        ],
      },
    ],
  },
  {
    slug: 'choosing-a-software-partner-for-enterprise-projects',
    title: 'How to choose a software partner for an enterprise project',
    description: 'What larger organisations should look for in a development partner: discovery, security, integration, phased delivery and support, with questions to ask before you sign.',
    published: '2026-12-06',
    readMinutes: 6,
    tag: 'Enterprise',
    intro: 'Choosing a partner for a larger software project is as much about process and risk as about code. These are the areas worth probing before you commit.',
    sections: [
      {
        heading: 'Look for a real discovery phase',
        paragraphs: [
          'A good partner spends time understanding your users, systems and constraints before quoting a final build. Discovery should produce a clear scope, a rough architecture and a phased plan, so that you are not signing off on guesses.',
        ],
      },
      {
        heading: 'Ask about security and compliance early',
        bullets: [
          'How is access controlled, and can the system use your single sign-on?',
          'How are data encrypted, logged and backed up?',
          'Which privacy rules apply to you, such as PIPEDA, GDPR or HIPAA, and how will the work be documented for your auditors?',
          'Will they sign an NDA before seeing your data, and will they work through your security review?',
        ],
      },
      {
        heading: 'Check how they integrate',
        paragraphs: [
          'Most enterprise software lives alongside existing systems: ERP, CRM, identity providers and internal APIs. Ask how they have approached integrations, how they handle systems with poor documentation, and how they test against them.',
        ],
      },
      {
        heading: 'Prefer phased delivery',
        paragraphs: [
          'Big-bang launches carry big risks. A phased plan with a pilot, measurable goals at each stage and the ability to adjust course is easier to govern and easier to stop if the evidence says so.',
        ],
      },
      {
        heading: 'Understand the engagement model',
        bullets: [
          'Fixed price suits a well-defined scope.',
          'A dedicated team suits a larger or evolving product.',
          'A retainer suits ongoing improvement and support after launch.',
        ],
      },
      {
        heading: 'Plan for after launch',
        paragraphs: [
          'Ask what support looks like: response times, monitoring, who fixes issues, and how knowledge is handed to your own team. Good documentation and a clean handover protect you if the relationship changes.',
        ],
      },
      {
        heading: 'Questions to ask before you sign',
        bullets: [
          'Who will actually do the work, and who is my day-to-day contact?',
          'How will we track progress and decisions?',
          'What happens if scope changes?',
          'Who owns the code and the data when the project ends?',
        ],
      },
    ],
  },
];

export const findPost = (slug: string | undefined) => posts.find(post => post.slug === slug);
