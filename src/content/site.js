export const promises = [
  {
    title: 'Your workflow, not ours',
    body: 'We build around how your team already works. They recognise it on day one, so there is nothing to retrain.',
  },
  {
    title: 'One source of truth',
    body: 'No more versions of the same spreadsheet, lost forms, or asking who has the latest copy.',
  },
  {
    title: 'Control built in',
    body: 'Permission gates, approval chains and an audit trail. Nothing goes out without the right sign-off.',
  },
  {
    title: 'Start small, own it',
    body: 'One process first, at a fixed price. Add the next one when the first is paying its way. The system is yours.',
  },
];

export const howItWorks = [
  {
    step: '01',
    name: 'Map',
    duration: '1-2 weeks',
    body: 'A paid Workflow Audit. We sit with your team, collect every form, spreadsheet and template, and map who approves what. You get the cost of your current process in rands and a fixed quote.',
  },
  {
    step: '02',
    name: 'Build',
    duration: '3-6 weeks',
    body: 'We assemble your system from our tested core modules and build only the parts that are unique to you. Where it helps, AI takes on the reading, sorting and drafting. Same steps, same sign-offs, without the retyping.',
  },
  {
    step: '03',
    name: 'Run',
    duration: 'After launch',
    body: 'We host, back up, secure and support what we build, so it keeps working. Support is priced in your proposal, sized to your system. Add the next process when you are ready.',
  },
];

export const solutions = {
  quoting: {
    slug: 'quoting',
    label: 'Quoting & approvals',
    audience: 'Manufacturers, fabricators and installers',
    headline: 'Quotes that build themselves, and never leave without sign-off.',
    intro:
      'If your estimators price jobs from a spec, a rate table and a mark-up spreadsheet, we turn that exact method into a system. The price builds itself, a manager approves it, and finance sends it.',
    today: [
      'Specs arrive by email and WhatsApp and get retyped into Excel',
      'Every estimator has their own copy of the price list',
      'Approvals happen by walking over to someone’s desk',
      'Nobody can say which version of a quote the client accepted',
    ],
    after: [
      'Spec captured once, price built from your rate table and mark-ups',
      'One price list, updated in one place, used by everyone',
      'Approval gates by value or margin, with amendments looping back',
      'Every quote tracked from request to accepted, with a full history',
    ],
    flow: ['Spec in', 'Price builds', 'Adjust', 'Approve', 'Send', 'Track'],
  },
  applications: {
    slug: 'applications',
    label: 'Applications & payments',
    audience: 'Bursary trusts, funds and grant-makers',
    headline: 'No applicant left waiting because a form was lost.',
    intro:
      'Download, print, certify, post, capture, verify, approve, pay, renew. We turn your application cycle into one system your administrators and trustees can trust, with the data kept in your own cloud if you prefer.',
    today: [
      'Printable forms and certified copies arrive by post and email',
      'Administrators retype applications into spreadsheets',
      'Verification lives in someone’s inbox',
      'Payments to institutions are tracked by hand and slip',
    ],
    after: [
      'Online application with document upload on any phone',
      'A verification checklist per applicant, with notes and history',
      'Committee approval with a clear audit trail',
      'Payment schedules to institutions, renewals and reminders built in',
    ],
    flow: ['Apply', 'Upload', 'Verify', 'Approve', 'Pay', 'Renew'],
  },
  'ai-automation': {
    slug: 'ai-automation',
    label: 'AI & automation',
    audience: 'Teams buried in reading, sorting and replying',
    headline: 'Let AI do the reading. Keep your people on the decisions.',
    intro:
      'Requests in the inbox, documents to check, forms to capture, the same questions answered every day. We put AI to work inside your process: it reads, sorts, checks and drafts, and a person approves anything that matters.',
    today: [
      'Someone reads every email and attachment and retypes what matters',
      'Documents are checked by hand against the same rules every time',
      'The same customer questions get answered over and over',
      'Work waits in a queue until the one person who knows it is free',
    ],
    after: [
      'Emails, PDFs and forms read for you, with unclear items flagged',
      'Documents checked against your rules before a person looks',
      'Replies and quotes drafted for a person to approve and send',
      'An assistant that answers from your own documents and policies',
    ],
    flow: ['Arrives', 'AI reads', 'Checks', 'Drafts', 'Approve', 'Done'],
  },
  operations: {
    slug: 'operations',
    label: 'Job cards & timesheets',
    audience: 'Security, staffing, logistics, facilities and workshops',
    headline: 'Stop hiring people to retype paper.',
    intro:
      'If your teams fill in job cards, timesheets or inspection sheets on paper, and someone in the office captures them into Excel, we replace the capture step with a system your field teams use directly.',
    today: [
      'Paper job cards and timesheets collected weekly',
      'A data capturer retypes them into Excel',
      'Errors surface only when invoices or payroll go wrong',
      'Managers chase signatures across sites',
    ],
    after: [
      'Field teams capture once on their phones, even offline',
      'Supervisor sign-off in the same flow',
      'Clean data straight into invoicing and payroll exports',
      'Dashboards by site, team and client',
    ],
    flow: ['Capture', 'Sign off', 'Check', 'Approve', 'Invoice', 'Report'],
  },
};

// Pricing anchors. Confirm with Papa before publishing (website-direction-2026-12.md).
export const STARTING_PRICE = 'R35,000';
export const AUDIT_PRICE = 'R6,500';

export const entryOffers = [
  {
    name: 'Quick estimate',
    tag: 'Two minutes',
    price: 'Free',
    priceNote: 'a price range for your project, on screen',
    features: [
      'Answer six questions about your process',
      'See a price range straight away',
      'Email it to yourself if you want to keep it',
    ],
    to: '#estimate',
    cta: 'Get an estimate',
  },
  {
    name: 'Workflow Audit',
    tag: 'Start here',
    price: AUDIT_PRICE,
    priceNote: 'Fixed fee, credited in full to your build within 60 days',
    features: [
      'Two working sessions, on-site or online',
      'Map of your current process and approval gates',
      'Cost of the current process in hours and rands',
      'Fixed quote with three options',
    ],
    to: '/workflow-audit',
    cta: 'Book a Workflow Audit',
    highlight: true,
  },
  {
    name: 'Systems',
    tag: 'Built for your process',
    price: `from ${STARTING_PRICE}`,
    priceNote: 'fixed price, paid in milestones',
    features: [
      'One process live in weeks',
      'Standard, hybrid or AI-led, whichever fits',
      'Import from your existing spreadsheets',
      'Hosting and support priced in your proposal',
    ],
    to: '/how-it-works',
    cta: 'How we build',
  },
];

export const pricingFaq = [
  {
    q: 'Is the estimate a quote?',
    a: 'No. It is a range based on what you tell us, so you know whether we are in your budget before anyone gets on a call. The fixed quote comes out of the Workflow Audit, once we have seen the process.',
  },
  {
    q: 'Why is there a fee for the audit?',
    a: 'Because the audit is real work with a real deliverable: a map of your process, what it costs you today, and a fixed quote. It is useful even if you never build with us. If you do, the full R6,500 is credited to your build.',
  },
  {
    q: 'How do we pay for the build?',
    a: 'A fixed price, paid in milestones: usually 40% to start, 40% at go-live and 20% after 30 days live. You never pay for work you have not seen.',
  },
  {
    q: 'Do you charge per user?',
    a: 'No. You pay for the system and the support it needs. Adding a colleague should never be a budget conversation.',
  },
  {
    q: 'What happens after launch?',
    a: 'We host it, back it up, keep it secure and support it. That is priced in your proposal and sized to your system, so a small tool does not carry a big retainer.',
  },
  {
    q: 'Does the AI make decisions for us?',
    a: 'Only the ones you choose. By default AI reads, sorts, checks and drafts, and a person approves anything that goes to a customer or moves money. Every step is logged.',
  },
  {
    q: 'What if we have been burned by developers before?',
    a: 'That is common, and fair. We work in milestones and can start with a small first phase on your real data, so you see it working before you commit to more.',
  },
  {
    q: 'Who owns the system?',
    a: 'You do, once it is paid for.',
  },
  {
    q: 'Where does our data live?',
    a: 'In South Africa or your own cloud account, with role-based access and an audit trail of who did what.',
  },
];

export const notList = [
  { title: 'Not a form tool', body: 'A form tool collects data. We run the process behind it: the approvals, the documents, the payments.' },
  { title: 'Not an ERP project', body: 'No year-long implementation. One process live in weeks, shaped to how you work.' },
  { title: 'Not per-user licences', body: 'You pay for the system and the support it needs. Your costs do not grow every time you hire.' },
];

export const signs = [
  { title: 'You have a "master" spreadsheet only one person really understands', body: 'If they are on leave, quotes or payments slow down. That is key-person risk, not a process.' },
  { title: 'The same information gets typed more than once', body: 'From a form into Excel, from Excel into an invoice, from the invoice into an email. Every retype is a chance for an error.' },
  { title: 'Approvals happen in corridors and WhatsApp groups', body: 'When something goes wrong, nobody can show who signed off on what, or when.' },
  { title: 'You are hiring someone to capture data', body: 'A data capturer job ad is the clearest sign the process is doing the work a system should.' },
  { title: 'People ask "which version is the latest?"', body: 'Multiple copies of the truth mean decisions are made on stale numbers.' },
  { title: 'Paper files hold personal information', body: 'Under POPIA you must know who accessed personal information and protect it. Filing cabinets cannot tell you that.' },
];

// One problem, three fits. Illustrative companies, not clients.
export const fitsProblem = {
  label: 'One problem, three fits',
  title: 'Quotes take three days. Every company fixes that differently.',
  intro: 'Three made-up businesses with the same problem: requests come in by email, someone retypes them into a spreadsheet, and the quote waits for a manager. Each got a different system, because each works differently.',
};

export const fits = [
  {
    company: 'Company A',
    who: 'A 12-person installer, about 40 quotes a month',
    fit: 'Standard system',
    why: 'Low volume and a team that likes control. They needed one price list and a proper approval step, not automation.',
    built: ['Quote form built on their own spreadsheet', 'Approval when the margin drops', 'Every quote tracked to accepted'],
    // Who does each step: person, system or ai. Drawn as the diagram on /systems.
    flow: [
      { step: 'Request comes in', by: 'person' },
      { step: 'Quote built from the price list', by: 'system' },
      { step: 'Manager approves low margins', by: 'person' },
      { step: 'Quote sent and tracked', by: 'system' },
    ],
    result: 'Quotes out the same day',
  },
  {
    company: 'Company B',
    who: 'A 35-person fabricator, about 150 quotes a month',
    fit: 'Hybrid',
    why: 'Volume was growing and two steps ate most of the time: retyping specs and chasing approvals. Only those two got automated.',
    built: ['Specs pulled from emails into the quote for a person to check', 'Approvals and reminders on WhatsApp', 'Weekly pipeline report sent by itself'],
    flow: [
      { step: 'Specs pulled from the email', by: 'system' },
      { step: 'Estimator checks them', by: 'person' },
      { step: 'Approval on WhatsApp', by: 'person' },
      { step: 'Quote sent, report runs itself', by: 'system' },
    ],
    result: 'Half the admin hours',
  },
  {
    company: 'Company C',
    who: 'A 90-person distributor, about 600 requests a month',
    fit: 'AI-led',
    why: 'Most requests were simple repeat orders buried in a busy inbox. AI handles the routine ones and people handle the exceptions.',
    built: ['AI reads every request and drafts the quote', 'Routine repeat orders approved in one tap', 'Unclear or large requests routed to a senior estimator'],
    flow: [
      { step: 'AI reads the request', by: 'ai' },
      { step: 'AI drafts the quote', by: 'ai' },
      { step: 'Routine: one-tap approval', by: 'person' },
      { step: 'Large or unclear: senior estimator', by: 'person' },
    ],
    result: 'Routine quotes in under an hour',
  },
];

// Fixed-fee personal websites. Confirm the price and terms with Papa before publishing.
export const siteOffer = {
  price: 'R2,000',
  priceNote: 'once-off, paid upfront',
  delivery: '2 to 3 working days',
  includes: [
    'A one-page website in one of three designs',
    'Your bio, photo, services, links and a contact button',
    'Works on phones first, fast to load',
    'Set up on your own domain',
    'Domain and hosting for the first year',
    'One round of changes',
  ],
};

// How people reach us. The WhatsApp number is a placeholder until Papa and Tyler
// choose the business number (deck decision 3, 2026-12-19).
export const contact = {
  email: 'hello@adakindigital.com',
  whatsapp: '27000000000',
  whatsappIsPlaceholder: true,
  replyPromise: 'the same working day',
};

// The two people a visitor deals with. Photos go in public/team/ once taken;
// until then each card shows initials. Roles and lines to be confirmed with Papa and Tyler.
export const founders = [
  { name: 'Tyler Adams', initials: 'TA', role: 'Co-founder', line: 'Usually your first call. Scope, price and timelines.', photo: null },
  { name: 'Papa Mabotja', initials: 'PM', role: 'Co-founder', line: 'Designs and builds what we ship. Ask him how it will work.', photo: null },
];
