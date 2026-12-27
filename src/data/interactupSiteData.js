/**
 * Complete verified public content extracted directly from https://interactup.in/,
 * https://interactup.in/app.js, and https://interactup.in/immersion.html.
 *
 * All image and video URLs point to real official assets hosted on interactup.in.
 */

const BASE = 'https://interactup.in/';

export const ECOSYSTEM_STATS = [
  { label: 'Community Members', value: '6,000+' },
  { label: 'Campus Chapters', value: '45+' },
  { label: 'Core Access', value: '100% Free' },
  { label: 'Case Outlines Solved', value: '400+' },
  { label: 'Stage Fear Overcome', value: '300+' },
];

export const INITIATIVE_MEDIA = {
  'student-community': {
    image: `${BASE}assets/initiatives/core-community.jpg`,
    video: `${BASE}assets/initiatives/core-community.mp4`,
  },
  professionals: {
    image: `${BASE}assets/initiatives/professionals.jpg`,
    video: `${BASE}assets/initiatives/professionals.mp4`,
  },
  'fluency-studio': {
    image: `${BASE}assets/initiatives/fluency.jpg`,
    video: `${BASE}assets/initiatives/fluency.mp4`,
  },
  'mind-nutrients': {
    image: `${BASE}assets/initiatives/mind-nutrients.jpg`,
    video: `${BASE}assets/initiatives/mind-nutrients.mp4`,
  },
  'live-projects': {
    image: `${BASE}assets/initiatives/live-projects.jpg`,
    video: `${BASE}assets/initiatives/live-projects.mp4`,
  },
  inspiretalk: {
    image: `${BASE}assets/initiatives/inspire-talk.jpg`,
    video: `${BASE}assets/initiatives/inspire-talk.mp4`,
  },
  'theatre-studio': {
    image: `${BASE}assets/initiatives/theatre-group.jpg`,
    video: `${BASE}assets/initiatives/theatre-group.mp4`,
  },
  'personal-branding': {
    image: `${BASE}assets/initiatives/linkedin-branding.jpg`,
    video: `${BASE}assets/initiatives/linkedin-branding.mp4`,
  },
  'blueprint-syndicate': {
    image: `${BASE}assets/initiatives/blueprint-syndicate.jpg`,
    video: `${BASE}assets/initiatives/blueprint-syndicate.mp4`,
  },
  'startup-district': {
    image: `${BASE}assets/initiatives/startup-group.jpg`,
    video: `${BASE}assets/initiatives/startup-group.mp4`,
  },
  'connect-circle': {
    image: `${BASE}assets/initiatives/connect-circle.jpg`,
    video: `${BASE}assets/initiatives/connect-circle.mp4`,
  },
  'social-centre': {
    image: `${BASE}assets/initiatives/interactup-social.jpg`,
    video: `${BASE}assets/initiatives/interactup-social.mp4`,
  },
  'international-pavilion': {
    image: `${BASE}assets/initiatives/interactup-international.jpg`,
    video: `${BASE}assets/initiatives/interactup-international.mp4`,
  },
};

export const COMMITTEE_MEMBERS = [
  { id: 'comm-megha', name: 'Megha', tenure: 'Tenure 2026 - 2027', role: 'President', trait: 'Compassionate guide | Turning ideas into actions!', image: `${BASE}assets/images/committee/megha.png` },
  { id: 'comm-nayna', name: 'Nayna', tenure: 'Tenure 2026 - 2027', role: 'General Secretary', trait: 'Stoic | Levelheaded optimistic voice | Resolute leader', image: `${BASE}assets/images/committee/nayna.png` },
  { id: 'comm-farahan', name: 'Farahan', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Curious Initiator | Vocal Visionary', image: `${BASE}assets/images/committee/farahan.png` },
  { id: 'comm-nishita', name: 'Nishita', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Driven Dreamer | Articulate Organizer', image: `${BASE}assets/images/committee/nishita.png` },
  { id: 'comm-indhuja', name: 'Indhuja', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Dynamic Explorer | Tech Catalyst', image: `${BASE}assets/images/committee/indhuja.png` },
  { id: 'comm-deven', name: 'Deven', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Resourceful Strategist | Inspiring Collaborator', image: `${BASE}assets/images/committee/deven.png` },
  { id: 'comm-sai', name: 'Sai', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Meticulous Planner | Operational Anchor', image: `${BASE}assets/images/committee/sai.png` },
  { id: 'comm-ananya', name: 'Ananya', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Eloquent Communicator | Community Builder', image: `${BASE}assets/images/committee/ananya.png` },
  { id: 'comm-somyaditya', name: 'Somyaditya', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Proactive Networker | Growth Catalyst', image: `${BASE}assets/images/committee/somyaditya.png` },
  { id: 'comm-vedika', name: 'Vedika', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Empathetic Mentor | Creative Thinker', image: `${BASE}assets/images/committee/vedika.png` },
  { id: 'comm-nikhil', name: 'Nikhil', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Energetic | People-oriented | Cultivated mind', image: `${BASE}assets/images/committee/nikhil.png` },
  { id: 'comm-ankur', name: 'Ankur', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Dedicated Student Leader | Empowering Peers', image: `${BASE}assets/images/logo.png` },
  { id: 'comm-tauheed', name: 'Tauheed', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Active Contributor | Youth Engagement Catalyst', image: `${BASE}assets/images/logo.png` },
  { id: 'comm-dhruv', name: 'Dhruv', tenure: 'Tenure 2026 - 2027', role: 'Core Member', trait: 'Strategic Thinker | Initiative Driver', image: `${BASE}assets/images/logo.png` },
];

export const COMMITTEE_PRIVILEGES = [
  { tag: 'Onboarding Credential', title: 'Official Executive Offer Letter', desc: 'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, executive role, and community credentials.' },
  { tag: 'End of Tenure', title: 'Certificate of Tenure Completion', desc: 'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a verifiable verification code.' },
  { tag: "Founder's Office", title: 'Letter of Recommendation (LOR)', desc: 'Bespoke executive reference letter signed by Founders & Board of Directors authored strictly from your performance, initiative, and appreciation standing.' },
  { tag: 'Lifetime Access', title: 'InteractUp Executive Alum Guild', desc: 'Lifetime VIP access to the closed executive alumni directory, senior corporate mentors, venture capital syndicates, and private alumni mixers worldwide.' },
  { tag: '20-Year Sovereign Board Fund', title: 'Board Share & 20-Year Profit Endowment', desc: 'Annual financial distributions for 20 years post-tenure calculated based on net appreciation points, leadership tenure, and zero-infraction standing.' },
  { tag: 'Annual Contribution Pool', title: 'Community Fund', desc: 'Annual Community Fund distributed at the end of tenure to members in the exact ratio of their contribution.' },
  { tag: 'Milestone Unlocks', title: 'Many More Sovereign Privileges', desc: 'Additional institutional benefits, founder grants, speaker fellowships, and global roundtables unlocked continuously with impact milestones.' },
];

export const PUBLIC_ANNOUNCEMENTS = [
  {
    id: 'ann-fluency-slots',
    tag: 'Active Slots',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    body: 'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics.',
    ctaLabel: 'Book Slot Allocation',
    ctaUrl: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    id: 'ann-bangalore-meetup',
    tag: 'Community Update',
    date: 'May 2026',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    body: 'Offline Bangalore Chapter mixer for students and professionals across all streams. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.',
    ctaLabel: 'Request Invite',
    ctaUrl: 'https://forms.gle/VrsZXdP883nYTSEh6',
  },
  {
    id: 'ann-5k-milestone',
    tag: 'Global Achievement',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000+ Confident Builders',
    body: 'Celebrating reaching over 5,000 active builders across our virtual community — solving 400+ business casing outlines and helping 300+ students conquer stage anxiety.',
    ctaLabel: 'Join Official WhatsApp',
    ctaUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
];

export const IMMERSION_DATA = {
  title: 'University Immersion Program — New Delhi Edition',
  tagline: 'Where academic theory meets real-world execution.',
  url: `${BASE}immersion.html`,
  stats: [
    { label: 'Duration', value: '2–7 Days (Flexible)' },
    { label: 'Cohort Size', value: '20+ Students' },
    { label: 'Location', value: 'New Delhi' },
    { label: 'Starting From', value: '₹3,000 / student / day' },
  ],
  pedagogy: [
    { step: '01', title: 'Applied Simulation', desc: 'Students navigate ambiguous briefs, live markets, and constrained resources.' },
    { step: '02', title: 'Facilitated Debrief', desc: 'External trainers dissect decision-making, biases, and team dynamics after each round.' },
    { step: '03', title: '360° Observation', desc: 'Continuous tracking of leadership, composure, and analytical clarity beyond grades.' },
    { step: '04', title: 'Faculty Insights', desc: 'Partner institutions receive a qualitative cohort summary of strengths and growth areas.' },
  ],
  formats: [
    { title: 'Personality & Leadership Workshops', desc: 'Expert-led sessions with external trainers focused on self-awareness and executive presence.' },
    { title: 'AdMack', desc: 'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.' },
    { title: 'Business Pitch', desc: 'Convert a raw concept into a structured, defensible business pitch under time constraints.' },
    { title: 'The Spotlight Arena & Creative Showdown', desc: 'Spontaneous public speaking on stage alongside unconventional team execution challenges.' },
    { title: 'The Real Delhi Market Challenge', desc: 'Teams receive a starting seed amount and multiply its value through real-world tasks in a live market environment.' },
  ],
  competencies: [
    'Leadership & Decision-Making',
    'Teamwork & Collaboration',
    'Critical Thinking & Logic',
    'Communication & Negotiation',
    'Creativity & Innovation',
    'Adaptability & Composure',
    'Entrepreneurial Initiative',
    'Analytical & Data Reasoning',
    'Digital & Technical Fluency',
    'Ethical Judgement',
    'Executive Stage Presence',
    'Crisis & Resource Management',
  ],
};

export const OFFICIAL_SECTIONS_NAV = [
  { id: 'immersion', label: 'Immersion (New Delhi)', modal: 'immersion' },
  { id: 'booth', label: '30s Speaker Booth', modal: 'speaker-booth' },
  { id: 'gallery', label: 'Live Experience Gallery', modal: 'archive-gallery' },
  { id: 'streak', label: 'Streak Arena 3D', modal: 'streak-arena' },
  { id: 'matchmaker', label: 'Find Your Circle', modal: 'find-circle' },
  { id: 'announcements', label: 'Announcements', modal: 'announcements' },
  { id: 'committee', label: 'Core Committee (14)', modal: 'committee' },
  { id: 'startup', label: 'Startup Launchpad', modal: 'launchpad' },
  { id: 'nutrients', label: 'Mind Nutrients / Skills', modal: 'skill-exchange' },
  { id: 'impact', label: 'Impact Tracker', modal: 'impact' },
];
