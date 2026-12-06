import { Building2, Cloud, FileCheck2, KeyRound, LifeBuoy, LockKeyhole, Rocket, Scale, Users } from 'lucide-react';

export const audiences = [
  {
    id: 'smb',
    tone: 'marigold',
    label: 'Startups and small businesses',
    title: 'Move fast, spend wisely.',
    points: ['A clear scope and a fixed quote', 'Websites, apps, WhatsApp and AI that pay for themselves', 'Plain-language help, no perfect brief needed'],
    cta: 'Start your project',
    href: '/?enquiry=Not%20sure%20yet#contact',
  },
  {
    id: 'enterprise',
    tone: 'cobalt',
    label: 'Mid-size and enterprise teams',
    title: 'Scale, security and integration.',
    points: ['Discovery, architecture and phased delivery', 'AI, RAG and custom platforms connected to your systems', 'Security reviews, NDAs and support agreements'],
    cta: 'Book an enterprise consultation',
    href: '/?enquiry=Enterprise%20consultation#contact',
  },
];

export const enterpriseCapabilities = [
  { icon: LockKeyhole, title: 'Security by design', text: 'Least-privilege access, encryption in transit and at rest, and secure development practices. We work with your security review.' },
  { icon: KeyRound, title: 'SSO and access control', text: 'Sign-in through your identity provider, role-based permissions and audit logs.' },
  { icon: FileCheck2, title: 'Compliance support', text: 'We design with your privacy and regulatory requirements in mind, such as PIPEDA, GDPR or HIPAA, and document what we build for your auditors.' },
  { icon: Cloud, title: 'Your environment', text: 'Cloud, private cloud or on-premises. For RAG and AI, your documents can stay inside your own environment.' },
  { icon: Scale, title: 'Data privacy for AI', text: 'Permission-aware retrieval, no training on your data without agreement, and logs of what was asked and answered.' },
  { icon: LifeBuoy, title: 'SLAs and support', text: 'Support agreements with agreed response times, monitoring and a named contact.' },
];

export const engagementModels = [
  { icon: Rocket, title: 'Fixed-price project', text: 'A defined scope, timeline and price. Best for websites, apps and clear-cut builds.' },
  { icon: Users, title: 'Dedicated team', text: 'A team that works as an extension of yours on a larger or evolving product.' },
  { icon: Building2, title: 'Retainer and support', text: 'Ongoing improvements, monitoring and support after launch.' },
];

export const enterpriseFlow = ['Discovery workshop', 'Architecture and security review', 'Pilot or proof of concept', 'Phased rollout', 'Support and optimisation'];

/** Illustrative scenarios of what we build. These are examples, not client results. */
export const scenarios = [
  { tag: 'RAG assistant', title: 'Policy and contract assistant', text: 'Staff ask questions in plain language. The assistant answers from approved documents, shows the source passage and respects each person’s access rights.' },
  { tag: 'AI agent', title: 'Claims or invoice processing', text: 'An agent reads incoming documents, extracts the fields, checks business rules and sends exceptions to a person, with a full audit trail.' },
  { tag: 'Platform', title: 'Customer and partner portal', text: 'A secure portal with single sign-on, role-based access and reporting, connected to your CRM or ERP.' },
];

/**
 * Fill these in with real, approved information and they appear on the home page. Empty lists stay hidden.
 * stats: { value: '25+', label: 'Projects delivered' }
 * clients: { name: 'Client name', logo: '/images/clients/logo.svg' }
 * testimonials: { quote: '...', name: 'Name', role: 'Role, Company' }
 */
export const proof = {
  stats: [] as { value: string; label: string }[],
  clients: [] as { name: string; logo: string }[],
  testimonials: [] as { quote: string; name: string; role: string }[],
};

export const commitments = [
  'NDA before we see your data',
  'Your data stays yours',
  'A named senior contact',
  'Clear scope, milestones and pricing',
];
