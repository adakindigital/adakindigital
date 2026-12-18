// Indicative ranges for the quick estimate. Starting points from pivot-brief.md §6,
// excl. VAT. The fixed quote comes from the Workflow Audit, never from this.

export const estimateQuestions = [
  {
    id: 'processes',
    label: 'How many processes do you want to fix?',
    options: [
      { value: 'one', label: 'One', hint: 'e.g. just quoting' },
      { value: 'few', label: 'Two or three', hint: 'linked, e.g. quote to invoice' },
      { value: 'many', label: 'Four or more', hint: 'a whole department' },
    ],
  },
  {
    id: 'approach',
    label: 'How much do you want automated?',
    options: [
      { value: 'standard', label: 'A proper system', hint: 'people do the work, faster' },
      { value: 'hybrid', label: 'Some automation', hint: 'the slowest steps done for you' },
      { value: 'ai', label: 'AI-led', hint: 'AI drafts, people approve' },
    ],
  },
  {
    id: 'users',
    label: 'How many people will use it?',
    options: [
      { value: 'small', label: 'Up to 10' },
      { value: 'medium', label: '11 to 40' },
      { value: 'large', label: 'More than 40' },
    ],
  },
  {
    id: 'today',
    label: 'What does it run on today?',
    options: [
      { value: 'paper', label: 'Paper and email' },
      { value: 'sheets', label: 'Spreadsheets', hint: 'we import them' },
      { value: 'system', label: 'An old system', hint: 'we move the data over' },
    ],
  },
  {
    id: 'integrations',
    label: 'Does it need to connect to other software?',
    options: [
      { value: 'none', label: 'No' },
      { value: 'one', label: 'One', hint: 'e.g. Xero or Sage' },
      { value: 'several', label: 'Several' },
    ],
  },
  {
    id: 'timing',
    label: 'When do you need it?',
    options: [
      { value: 'exploring', label: 'Just exploring' },
      { value: 'quarter', label: 'In the next three months' },
      { value: 'urgent', label: 'As soon as possible' },
    ],
  },
];

export const initialAnswers = Object.fromEntries(estimateQuestions.map((question) => [question.id, null]));

const base = { one: [35000, 55000], few: [80000, 150000], many: [180000, 300000] };
const approachFactor = { standard: [1, 1], hybrid: [1.15, 1.3], ai: [1.35, 1.6] };
const usersFactor = { small: 1, medium: 1.1, large: 1.25 };
const dataCost = { paper: [0, 0], sheets: [5000, 10000], system: [15000, 30000] };
const integrationCost = { none: [0, 0], one: [12000, 20000], several: [30000, 60000] };
const weeks = { one: '3 to 6 weeks', few: '6 to 10 weeks', many: '3 to 6 months, in phases' };

const roundTo = (value, step) => Math.round(value / step) * step;

export function estimateRange(answers) {
  if (Object.values(answers).some((answer) => answer === null)) return null;
  const [baseLow, baseHigh] = base[answers.processes];
  const [factorLow, factorHigh] = approachFactor[answers.approach];
  const users = usersFactor[answers.users];
  const low = baseLow * factorLow * users + dataCost[answers.today][0] + integrationCost[answers.integrations][0];
  const high = baseHigh * factorHigh * users + dataCost[answers.today][1] + integrationCost[answers.integrations][1];
  return { low: roundTo(low, 5000), high: roundTo(high, 5000), timeline: weeks[answers.processes] };
}
