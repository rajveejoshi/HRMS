// All recruitment data is static. The "AI" fields are pre-written sample output.
export const stages = ['Applied', 'Screening', 'Shortlisted', 'Interview', 'Evaluation', 'Selected', 'Rejected', 'On Hold'];

export const jobs = [
  { id: 'J1', title: 'Senior React Developer', dept: 'Engineering', location: 'Ahmedabad', type: 'Full-time', level: '4–7 yrs', status: 'published', deadline: '31 Dec 2026',
    required: ['React', 'TypeScript', 'REST APIs', 'Testing'], preferred: ['Next.js', 'AWS'],
    aiSummary: 'Core need is production React with TypeScript. "Strong communication" is listed but not tied to a measurable expectation. Experience range (4–7 yrs) conflicts with "lead the team" duty.' },
  { id: 'J2', title: 'QA Automation Engineer', dept: 'QA', location: 'Remote', type: 'Full-time', level: '2–4 yrs', status: 'published', deadline: '20 Dec 2026',
    required: ['Selenium', 'API testing', 'Test planning'], preferred: ['Cypress', 'CI/CD'],
    aiSummary: 'Clear requirements. Add the expected test-framework language (Java or JS) to avoid mismatched applicants.' },
  { id: 'J3', title: 'UI/UX Designer', dept: 'Design', location: 'Ahmedabad', type: 'Full-time', level: '3–5 yrs', status: 'paused', deadline: '15 Jan 2027',
    required: ['Figma', 'Design systems', 'User research'], preferred: ['Motion design'],
    aiSummary: 'Portfolio expectations are missing. Specify whether product or marketing design experience is preferred.' },
  { id: 'J4', title: 'Sales Executive', dept: 'Sales', location: 'Surat', type: 'Full-time', level: '1–3 yrs', status: 'draft', deadline: '—',
    required: ['B2B sales', 'CRM tools', 'Negotiation'], preferred: ['Gujarati + Hindi'],
    aiSummary: 'Targets and territory are not defined. Add quota expectations to make screening objective.' },
];

const h = (stage) => [{ stage: 'Applied', reason: 'Application received', at: '02 Dec 2026' }, ...(stage === 'Applied' ? [] : [{ stage, reason: 'Moved after review', at: '10 Dec 2026' }])];

export const candidates = [
  { id: 'C1', name: 'Ishita Desai', job: 'J1', exp: 6, source: 'LinkedIn', stage: 'Interview', score: 91, matched: ['React', 'TypeScript', 'REST APIs', 'Testing', 'AWS'], gaps: ['Next.js'], concerns: [], edu: 'B.E. Computer Engineering', summary: 'Six years on product teams, led a design-system rebuild. Strong test culture.', avg: 4.4, rec: 'Hire', history: h('Interview') },
  { id: 'C2', name: 'Rohan Bhatt', job: 'J1', exp: 5, source: 'Referral', stage: 'Evaluation', score: 84, matched: ['React', 'TypeScript', 'REST APIs'], gaps: ['Testing', 'AWS'], concerns: ['Two jobs under 1 year'], edu: 'B.Tech IT', summary: 'Fast delivery, mostly startup work. Light on automated testing.', avg: 3.8, rec: 'Further evaluation', history: h('Evaluation') },
  { id: 'C3', name: 'Tanvi Rao', job: 'J1', exp: 3, source: 'Naukri', stage: 'Shortlisted', score: 72, matched: ['React', 'REST APIs'], gaps: ['TypeScript', 'Testing'], concerns: ['Below experience range'], edu: 'MCA', summary: 'Solid React fundamentals, growing into TypeScript.', avg: null, rec: null, history: h('Shortlisted') },
  { id: 'C4', name: 'Yash Solanki', job: 'J1', exp: 8, source: 'Website', stage: 'Screening', score: 66, matched: ['React', 'REST APIs', 'Testing'], gaps: ['TypeScript'], concerns: ['Above experience range', 'Salary expectation unclear'], edu: 'B.E. Electronics', summary: 'Long career, recent years in management.', avg: null, rec: null, history: h('Screening') },
  { id: 'C5', name: 'Pooja Vyas', job: 'J2', exp: 3, source: 'LinkedIn', stage: 'Interview', score: 88, matched: ['Selenium', 'API testing', 'Test planning', 'CI/CD'], gaps: ['Cypress'], concerns: [], edu: 'B.Sc IT', summary: 'Built a regression suite cutting release testing from 3 days to 6 hours.', avg: 4.1, rec: 'Hire', history: h('Interview') },
  { id: 'C6', name: 'Harsh Parmar', job: 'J2', exp: 2, source: 'Referral', stage: 'Selected', score: 81, matched: ['Selenium', 'API testing'], gaps: ['Test planning', 'Cypress'], concerns: [], edu: 'B.E. Computer Engineering', summary: 'Quick learner, strong API testing with Postman.', avg: 4.0, rec: 'Hire', history: h('Selected') },
  { id: 'C7', name: 'Nidhi Chauhan', job: 'J2', exp: 1, source: 'Naukri', stage: 'Rejected', score: 48, matched: ['Test planning'], gaps: ['Selenium', 'API testing'], concerns: ['No automation experience'], edu: 'B.Com', summary: 'Manual testing background only.', avg: null, rec: null, history: [...h('Rejected'), { stage: 'Rejected', reason: 'Missing core automation skills', at: '11 Dec 2026' }] },
  { id: 'C8', name: 'Aditi Kothari', job: 'J3', exp: 4, source: 'Behance', stage: 'On Hold', score: 86, matched: ['Figma', 'Design systems', 'User research'], gaps: ['Motion design'], concerns: ['Role currently paused'], edu: 'B.Des', summary: 'Shipped two design systems; strong research portfolio.', avg: null, rec: null, history: h('On Hold') },
  { id: 'C9', name: 'Vivek Jani', job: 'J3', exp: 3, source: 'Website', stage: 'Applied', score: 70, matched: ['Figma'], gaps: ['Design systems', 'User research'], concerns: [], edu: 'B.Des', summary: 'Visual strength, limited product research exposure.', avg: null, rec: null, history: h('Applied') },
  { id: 'C10', name: 'Kunal Mistry', job: 'J1', exp: 5, source: 'Referral', stage: 'Applied', score: 77, matched: ['React', 'TypeScript'], gaps: ['Testing', 'REST APIs'], concerns: [], edu: 'B.Tech CSE', summary: 'Frontend-heavy; limited backend integration.', avg: null, rec: null, history: h('Applied') },
];

export const interviews = [
  { id: 'I1', cand: 'C1', stage: 'Technical', date: '17 Dec 2026', time: '11:00', mins: 60, panel: ['Neha Kapoor', 'Riya Shah'], status: 'Scheduled' },
  { id: 'I2', cand: 'C5', stage: 'Managerial', date: '18 Dec 2026', time: '15:00', mins: 45, panel: ['Neha Kapoor'], status: 'Scheduled' },
  { id: 'I3', cand: 'C2', stage: 'Technical', date: '12 Dec 2026', time: '10:30', mins: 60, panel: ['Riya Shah'], status: 'Done' },
  { id: 'I4', cand: 'C6', stage: 'Final', date: '09 Dec 2026', time: '16:00', mins: 30, panel: ['Neha Kapoor', 'Pooja Nair'], status: 'Done' },
];

// AI-generated sample question sets by interview stage.
export const questionBank = {
  Technical: [
    { t: 'Technical', q: 'Walk through how you would structure state for a multi-step form with async validation.' },
    { t: 'Technical', q: 'How do you decide between context, a state library and server-state caching?' },
    { t: 'Situational', q: 'A release is failing only in production. How do you narrow it down?' },
  ],
  Managerial: [
    { t: 'Behavioral', q: 'Describe a time you disagreed with a teammate on approach. What happened?' },
    { t: 'Competency', q: 'How do you prioritise when three stakeholders each say their task is urgent?' },
  ],
  Final: [
    { t: 'Behavioral', q: 'What would make you leave this role in a year?' },
    { t: 'Situational', q: 'How would you handle onboarding in your first 30 days?' },
  ],
  HR: [{ t: 'Behavioral', q: 'Why this role and this company?' }],
};
export const followUps = ['Ask for a concrete metric from that project', 'Clarify their own contribution versus the team’s', 'Probe the unanswered testing question'];
