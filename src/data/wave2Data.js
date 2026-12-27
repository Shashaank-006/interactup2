/**
 * Wave 2 Feature Data — Real Preserved Categories, Quiz Rules, Topics & Templates
 * Zero fabricated user metrics, listings, or external placeholder URLs.
 */

export const SPEAKING_TOPICS = [
  'Why listening often matters more than speaking in a room of leaders',
  'One mistake that taught you more than any classroom lecture',
  'Should universities replace half of exams with live real-world projects?',
  'How to stay calm and articulate when you disagree with someone senior',
  'What separates a loud speaker from a memorable communicator?',
  'Describe a problem in your campus or city you would fix in 30 days',
  'Is networking about knowing more people or helping the right people?',
  'Why overcoming stage fear changes how you handle career interviews',
  'How technology can strengthen human empathy instead of replacing it',
  'Pitch an idea you believe every student should try before graduating',
];

export const FILLER_WORDS = ['um', 'uh', 'er', 'ah', 'like', 'basically', 'actually', 'literally', 'you know'];

export const ARCHIVE_CATEGORIES = [
  { id: 'all', label: 'All Archive' },
  { id: 'leader-talks', label: 'Leader Talks' },
  { id: 'debates', label: 'Debates & Battles' },
  { id: 'reels', label: 'Reels & Clips' },
  { id: 'workshops', label: 'Workshops & Meetups' },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'profile',
    step: '01 · Who You Are',
    prompt: 'Which best describes your current journey?',
    options: [
      { id: 'undergrad', label: 'Undergraduate student', hint: 'Exploring skills, circles & first projects' },
      { id: 'postgrad', label: 'Postgraduate / specialized degree', hint: 'Strategy, research, policy & leadership' },
      { id: 'founder', label: 'Early-stage founder / builder', hint: 'MVPs, co-founders & venture pitching' },
      { id: 'professional', label: 'Working professional', hint: 'Networking, domain growth & mentoring' },
      { id: 'creative', label: 'Creative writer, actor or artist', hint: 'Storytelling, performance & expression' },
    ],
  },
  {
    id: 'goal',
    step: '02 · Primary Priority',
    prompt: 'What would you most love to build right now?',
    options: [
      { id: 'speaking', label: 'Public speaking & fluency', hint: 'Overcome stage fear & think on your feet' },
      { id: 'branding', label: 'Personal branding & career presence', hint: 'LinkedIn storytelling, CV & portfolio' },
      { id: 'wellness', label: 'Mental wellness & friendships', hint: 'Warm peer circle & real conversations' },
      { id: 'casework', label: 'Problem-solving & casework', hint: 'Live audits, research & deep topics' },
      { id: 'startup', label: 'Startup pitching & venture funding', hint: 'Build, validate & pitch with peers' },
    ],
  },
  {
    id: 'commitment',
    step: '03 · Weekly Rhythm',
    prompt: 'How much time can you realistically commit each week?',
    options: [
      { id: 'light', label: '1–2 hours / week', hint: 'Weekend sessions & open conversations' },
      { id: 'steady', label: '3–5 hours / week', hint: 'Consistent circles, tasks & workshops' },
      { id: 'deep', label: '6+ hours / week', hint: 'Active projects, leadership & venture building' },
    ],
  },
];

export function computeCircleRecommendations({ profile, goal, commitment }) {
  const recs = [];
  const add = (locationId, reason) => {
    if (!recs.find((r) => r.locationId === locationId)) {
      recs.push({ locationId, reason });
    }
  };

  if (goal === 'speaking') {
    add('fluency-studio', 'Core home for impromptu speaking, debates, and the 30-second Speaker Booth.');
    add('inspiretalk', 'Observe executive playbooks and build stage readiness.');
  } else if (goal === 'branding') {
    add('personal-branding', 'Build LinkedIn authority, review your CV, and frame real proof of work.');
    add('exhibition-gallery', 'Showcase verified achievements and curated projects.');
  } else if (goal === 'wellness') {
    add('connect-circle', 'Warm, privacy-first peer garden built for friendship and wellbeing.');
    add('student-community', 'Relaxed discussions and supportive peer circles.');
  } else if (goal === 'casework') {
    add('mind-nutrients', 'Invite-only small-group learning across AI, policy, strategy & valuation.');
    add('live-projects', 'Six real-world audit, research, and corporate collaboration tracks.');
  } else if (goal === 'startup') {
    add('startup-district', 'Startup Launchpad check-ins, MVP testing, and venture pitching.');
    add('blueprint-syndicate', 'Design business models and test prototypes with builders.');
  }

  if (profile === 'creative') add('theatre-studio', 'Storytelling, acting rehearsals, scriptwriting, and stage presence.');
  if (profile === 'professional') add('professionals', 'Domain networking lounges and mentorship pathways.');
  if (profile === 'founder') add('startup-district', 'Connect with fellow founders and co-founder matchmaking.');
  if (profile === 'postgrad') add('mind-nutrients', 'Deep peer-teaching sessions on complex modern domains.');
  if (profile === 'undergrad') add('student-community', 'Start with peer learning, interviews, and campus competitions.');

  if (commitment === 'deep') {
    add('collaboration-workshop', 'Lead real project milestones and collaborate across teams.');
  } else if (commitment === 'light') {
    add('fluency-studio', 'Low-barrier weekend sessions that fit right around your schedule.');
  }

  return recs.slice(0, 3);
}

export const LINKEDIN_ACCOMPLISHMENT_TYPES = [
  { id: 'speaking', label: 'Speaking / Debate Milestone' },
  { id: 'project', label: 'Live Project / Audit Experience' },
  { id: 'leadership', label: 'Community / Campus Leadership' },
  { id: 'learning', label: 'Mind Nutrients / Skill Sprint' },
  { id: 'startup', label: 'Startup / Prototype Milestone' },
];

export function formatLinkedInPost({ type, headline, details, takeaway, hashtag = '#InteractUp #Leadership #Communication' }) {
  const leadMap = {
    speaking: 'Stepping up to the mic used to feel intimidating. Recently, I took a real step forward:',
    project: 'Hands-on execution teaches what textbooks never can. Sharing a practical milestone:',
    leadership: 'Building alongside people who care about growth changes everything:',
    learning: 'One hour of teaching others locks in ten hours of reading. Here is what I explored:',
    startup: 'Turning an idea into something people can actually test takes honest feedback:',
  };
  const lead = leadMap[type] || leadMap.speaking;
  const lines = [lead];
  if (headline.trim()) lines.push('', headline.trim());
  if (details.trim()) lines.push('', details.trim());
  if (takeaway.trim()) lines.push('', `Key takeaway: ${takeaway.trim()}`);
  lines.push('', 'Grateful for the conversations and peer feedback inside InteractUp.', '', hashtag);
  return lines.join('\n');
}

export const CERTIFICATE_LADDER_LEVELS = [
  { level: 1, tier: 'Bronze Foundation', requirement: 'First verified challenge victory' },
  { level: 2, tier: 'Bronze Momentum', requirement: 'Sustained streak — pauses (does not wipe) on loss' },
  { level: 3, tier: 'Silver Articulator', requirement: 'Resumes progress after next verified win' },
  { level: 4, tier: 'Silver Strategist', requirement: 'Multi-opponent verified record' },
  { level: 5, tier: 'Gold Leader', requirement: 'Top-tier verified credential issued with unique ID' },
];

export const OFFICIAL_RANKING_CRITERIA = [
  { rank: '1st', metric: 'Blocks Owned', note: 'Permanent mints from Central Events & official 1v1 captures' },
  { rank: '2nd', metric: 'Unique Opponents Defeated', note: 'Tie-breaker rewarding breadth of real competition' },
  { rank: '3rd', metric: 'Central Events Won', note: 'Final tie-breaker for flagship event champions' },
];
