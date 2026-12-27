/**
 * InteractUp Living 3D Campus — Single Source of Truth for Spatial Layout
 *
 * Every coordinate is carefully spaced so no building footprint overlaps another,
 * paths radiate organically from the Central Community Courtyard (0, 0, 0),
 * and the campus stream winds from NW (-60, -28) to SE (46, 54).
 *
 * Note on backend honesty:
 * Where live APIs or official application URLs from the original repo are not yet
 * connected in this fresh workspace, `integrationStatus` explicitly marks them as
 * pending connection rather than inventing URLs or fabricating user data.
 */

export const CAMPUS_PALETTE = {
  ivory: '#f4ede1',
  ivoryWarm: '#ebe0ce',
  sand: '#d8c9b0',
  limestone: '#cbc2b2',
  stoneDark: '#7a756b',
  oak: '#a87849',
  cedar: '#7a5234',
  terracotta: '#b3623a',
  terracottaDark: '#8b4728',
  forest: '#2c4c38',
  forestDeep: '#1e3527',
  sage: '#7d9474',
  moss: '#5d7a53',
  meadow: '#8aa070',
  meadowLight: '#9cb17c',
  water: '#6f9694',
  glass: '#d6e3df',
  brass: '#c99642',
  gold: '#dca044',
  roofSlate: '#5a615b',
};

export const JOURNEY_STOPS = [
  {
    id: 'aerial',
    label: 'Overview',
    position: [0, 34, 62],
    target: [0, 1.5, -2],
    timeOfDay: 'morning',
    focusIds: [],
  },
  {
    id: 'gateway',
    label: 'Gate',
    position: [4.2, 5.4, 44.5],
    target: [0, 2.7, 22],
    timeOfDay: 'morning',
    focusIds: ['gateway'],
  },
  {
    id: 'courtyard',
    label: 'Courtyard',
    position: [13.5, 6.2, 11.2],
    target: [0, 1.7, 0.5],
    timeOfDay: 'morning',
    focusIds: ['courtyard', 'student-community', 'mentorship-lounge'],
  },
  {
    id: 'speaking',
    label: 'Speaking',
    position: [44, 16, 29],
    target: [20.5, 2.4, 6],
    timeOfDay: 'golden',
    focusIds: ['fluency-studio', 'inspiretalk'],
  },
  {
    id: 'innovation',
    label: 'Startups',
    position: [-20, 22, -4],
    target: [-21.5, 2.2, -36],
    timeOfDay: 'golden',
    focusIds: ['startup-district', 'blueprint-syndicate'],
  },
  {
    id: 'international',
    label: 'Global',
    position: [28, 22, -2],
    target: [29.5, 2.4, -34.5],
    timeOfDay: 'golden',
    focusIds: ['international-pavilion', 'campus-partnerships'],
  },
  {
    id: 'leaders',
    label: 'Leaders',
    position: [0, 6.8, -32.5],
    target: [0, 2.0, -49],
    timeOfDay: 'morning',
    focusIds: ['governance-hall'],
  },
  {
    id: 'arena',
    label: 'Arena',
    position: [68, 20, 42],
    target: [42, 2.2, 16],
    timeOfDay: 'evening',
    focusIds: ['streak-arena', 'opportunity-square', 'collaboration-workshop'],
  },
];

export const ACTION_HINTS = {
  gateway: 'Enter Campus',
  courtyard: 'Find Your Circle',
  'student-community': 'Find Your Circle',
  'fluency-studio': 'Speaker Booth & Debate',
  inspiretalk: 'Events Calendar',
  'theatre-studio': 'Stage Events',
  'startup-district': 'Startup Launchpad',
  'blueprint-syndicate': 'Idea Validation',
  'international-pavilion': 'Global Meetings',
  'campus-partnerships': 'Chapters & Inquiry',
  'streak-arena': 'Enter Arena 3D',
  'opportunity-square': 'Marketplace',
  'live-projects': '6 Live Tracks',
  'collaboration-workshop': '3D Assembly Sim',
  'personal-branding': 'LinkedIn Builder',
  'exhibition-gallery': 'Media Archive',
  'governance-hall': 'Verify Certificate',
  'mentorship-lounge': 'Mentor Lounge',
  professionals: 'Mentor Network',
  'campus-library': 'Resource Library',
  'mind-nutrients': 'Skill Exchange',
  'social-centre': 'Impact Tracker',
  'impact-landscape': 'Impact Tracker',
  'connect-circle': 'Find Your Circle',
};

export const CAMPUS_LOCATIONS = [
  // --- Central Core & Gateway ---
  {
    id: 'gateway',
    name: 'Campus Entrance Gateway',
    zone: 'Welcome',
    category: 'core',
    position: [0, 0, 28],
    rotation: 0,
    radius: 5.5,
    cameraPos: [0, 5.8, 41],
    cameraTarget: [0, 3.0, 22],
    archetype: 'gateway',
    shortLabel: 'Entrance Gate',
    accent: CAMPUS_PALETTE.gold,
    summary:
      'The timber-and-limestone threshold into the InteractUp world. Open the doors to travel down the central promenade into the living campus courtyard.',
    highlights: [
      'Cinematic entrance pathway into the Central Courtyard',
      'Direct spatial orientation across all 13 initiatives',
      'Accessible quick-jump compass & campus directory',
    ],
    phaseTag: 'Phase 1–3 Live',
    integrationStatus: 'Interactive 3D threshold operational.',
  },
  {
    id: 'courtyard',
    name: 'Central Community Courtyard',
    zone: 'Heart of Campus',
    category: 'core',
    position: [0, 0, 0],
    rotation: 0,
    radius: 10.5,
    cameraPos: [11, 7.2, 14],
    cameraTarget: [0, 1.5, 0],
    archetype: 'courtyard',
    shortLabel: 'Courtyard',
    accent: CAMPUS_PALETTE.terracotta,
    summary:
      'The sunlit gathering heart connecting every InteractUp building via stone pathways, timber pergolas, benches, and active peer conversations.',
    highlights: [
      'Pedestrian crossroads linking all 13 initiatives',
      'Active student, mentor, and speaker gatherings',
      'Community notice plinth & sundial centerpiece',
    ],
    phaseTag: 'Phase 1–3 Live',
    integrationStatus: 'Living central hub operational.',
  },

  // --- 13 Official Existing Initiatives ---
  {
    id: 'student-community',
    name: 'Student Community House',
    zone: 'Core Initiative · 01',
    category: 'initiative',
    position: [-15, 0, 14],
    rotation: 0.55,
    radius: 6.2,
    cameraPos: [-6, 6.2, 24],
    cameraTarget: [-15, 2.2, 14],
    archetype: 'gable-house',
    shortLabel: 'Student House',
    accent: '#b3623a',
    summary:
      'The central home for Core Student Community—featuring courtyard tables, peer-learning areas, interview practice spaces, and competition prep circles.',
    highlights: [
      'Group discussions & collaborative student tables',
      'Interview practice & competition preparation rooms',
      'Pathway directly from the Central Courtyard',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Interior',
    integrationStatus: 'Original WhatsApp/community registration URL pending repo connection.',
  },
  {
    id: 'professionals',
    name: "Professionals' Workspace",
    zone: 'Core Initiative · 02',
    category: 'initiative',
    position: [-16, 0, -18],
    rotation: -0.6,
    radius: 6.0,
    cameraPos: [-5, 7.0, -9],
    cameraTarget: [-16, 2.6, -18],
    archetype: 'modern-office',
    shortLabel: 'Professionals',
    accent: '#3e5e52',
    summary:
      'A refined stone-and-glass studio for InteractUp Professionals—hosting domain networking lounges, meeting rooms, and collaborative career spaces.',
    highlights: [
      'Domain-specific networking lounges & terraces',
      'Meeting rooms for working professionals',
      'Mentorship & cross-industry collaboration link',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Interior',
    integrationStatus: 'Professionals Network registration URL pending repo connection.',
  },
  {
    id: 'fluency-studio',
    name: 'Fluency Studio',
    zone: 'Core Initiative · 03',
    category: 'initiative',
    position: [15, 0, 14],
    rotation: -0.5,
    radius: 5.5,
    cameraPos: [7, 5.8, 24],
    cameraTarget: [15, 2.2, 14],
    archetype: 'octagon-studio',
    shortLabel: 'Fluency Studio',
    accent: '#c9883b',
    summary:
      'Dedicated acoustic timber studio for Fluency & Weekend Sessions—speaking practice booths, impromptu stages, and debate spaces to overcome stage fear.',
    highlights: [
      'Outdoor impromptu-speaking step platform',
      'Debate chamber & 30-second Speaker Booth (Wave 2)',
      'Audio-reactive studio environment planned next',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Booth',
    integrationStatus: 'Fluency coaching application URL & real audio booth scheduled for Wave 2.',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients Learning Centre',
    zone: 'Core Initiative · 04',
    category: 'initiative',
    position: [-23, 0, -2],
    rotation: Math.PI / 2,
    radius: 5.8,
    cameraPos: [-11, 6.2, 4],
    cameraTarget: [-23, 2.2, -2],
    archetype: 'zen-pavilion',
    shortLabel: 'Mind Nutrients',
    accent: '#638060',
    summary:
      'A serene cedar-eaved peer-learning pavilion for weekly invite-only Mind Nutrients batches exploring AI workflows, policy, law, healthcare, strategy, and valuation.',
    highlights: [
      'Small-group discussion tables & whiteboards',
      'Ten-minute peer-teaching session format',
      'Quiet garden terrace overlooking the stream',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Interior',
    integrationStatus: 'Invite-only application portal URL pending repo connection.',
  },
  {
    id: 'live-projects',
    name: 'Live Projects Office',
    zone: 'Core Initiative · 05',
    category: 'initiative',
    position: [-36, 0, 10],
    rotation: 0.25,
    radius: 6.5,
    cameraPos: [-24, 7.2, 21],
    cameraTarget: [-36, 2.5, 10],
    archetype: 'timber-warehouse',
    shortLabel: 'Live Projects',
    accent: '#915c3a',
    summary:
      'Practical execution complex covering Mystery Audit, Fixed Asset Audit, Stock Audit, Pan-India Market & Youth Research, Campus Activation, and Corporate Collaborations.',
    highlights: [
      'Six authentic live project execution tracks',
      'Workstations, research rooms & project yard',
      'Connected to corporate & campus partner pathways',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Tracks',
    integrationStatus: 'Live project listings & application APIs pending backend connection.',
  },
  {
    id: 'inspiretalk',
    name: 'InspireTalk Auditorium',
    zone: 'Core Initiative · 06',
    category: 'initiative',
    position: [26, 0, -2],
    rotation: -Math.PI / 2,
    radius: 7.4,
    cameraPos: [13, 8.2, 6],
    cameraTarget: [26, 3.0, -2],
    archetype: 'auditorium',
    shortLabel: 'InspireTalk',
    accent: '#a95836',
    summary:
      'The signature curved limestone-and-timber auditorium where industry leaders, founders, and executives share candid execution playbooks with the community.',
    highlights: [
      'Stepped wooden roof ribs & arched clerestory glass',
      'Main presentation stage with active speaker scene',
      'Connected to Live Experience Archive & Events',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Stage',
    integrationStatus: 'Event RSVP & session schedule feed pending backend connection.',
  },
  {
    id: 'theatre-studio',
    name: 'Theatre Studio',
    zone: 'Core Initiative · 07',
    category: 'initiative',
    position: [21, 0, -21],
    rotation: -2.2,
    radius: 5.8,
    cameraPos: [11, 6.8, -11],
    cameraTarget: [21, 2.4, -21],
    archetype: 'theatre',
    shortLabel: 'Theatre Studio',
    accent: '#8c4939',
    summary:
      'An expressive brick-and-oak performance hall for storytelling, acting rehearsals, scriptwriting, and stage confidence.',
    highlights: [
      'Proscenium stage canopy & outdoor rehearsal deck',
      'Scriptwriting and vocal expression workspaces',
      'Ambient character rehearsal circle outside',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Interior',
    integrationStatus: 'Theatre Group registration URL pending repo connection.',
  },
  {
    id: 'personal-branding',
    name: 'Personal Branding Studio',
    zone: 'Core Initiative · 08',
    category: 'initiative',
    position: [-32, 0, -16],
    rotation: 1.15,
    radius: 5.4,
    cameraPos: [-22, 6.5, -6],
    cameraTarget: [-32, 2.2, -16],
    archetype: 'skylight-studio',
    shortLabel: 'Branding Studio',
    accent: '#5a7068',
    summary:
      'Daylight-filled creative studio supporting LinkedIn Personal Branding, CV reviews, content desks, and portfolio presentation.',
    highlights: [
      'North-facing skylight gallery & photography nook',
      'LinkedIn Portfolio Builder integration (Wave 2)',
      'Resume review & storytelling consultation rooms',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Tool',
    integrationStatus: 'Personal branding application & builder persistence pending backend.',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Innovation Workshop',
    zone: 'Core Initiative · 09',
    category: 'initiative',
    position: [-34, 0, -34],
    rotation: 0.78,
    radius: 6.0,
    cameraPos: [-22, 7.2, -23],
    cameraTarget: [-34, 2.4, -34],
    archetype: 'sawtooth-workshop',
    shortLabel: 'Blueprint',
    accent: '#b87d3d',
    summary:
      'Sawtooth-roof maker workshop where builders design business models, run ideation sprints, craft prototypes, and test ideas live.',
    highlights: [
      'Ideation courtyard & prototyping benches',
      'Product demonstration & validation tables',
      'Connected directly to the Startup District',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Lab',
    integrationStatus: 'Blueprint Syndicate application URL pending repo connection.',
  },
  {
    id: 'startup-district',
    name: 'Startup District',
    zone: 'Core Initiative · 10',
    category: 'initiative',
    position: [-9, 0, -38],
    rotation: 0.12,
    radius: 7.5,
    cameraPos: [-9, 8.8, -22],
    cameraTarget: [-9, 2.4, -38],
    archetype: 'startup-cluster',
    shortLabel: 'Startup District',
    accent: '#c27a34',
    summary:
      'Cluster of stepped timber-and-stone venture studios anchoring the Start-Up Group and Startup Launchpad—weekly check-ins, MVP testing, co-founder discovery, and pitch events.',
    highlights: [
      'Three interconnected founder studio pavilions',
      'Shared outdoor pitch deck & venture exhibition yard',
      'Confidential idea visibility controls in Wave 3',
    ],
    phaseTag: 'Architecture Ready · Wave 2–3 Launchpad',
    integrationStatus: 'Pitch deck & idea submission APIs pending backend connection.',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle Garden',
    zone: 'Core Initiative · 11',
    category: 'initiative',
    position: [-28, 0, 27],
    rotation: 0.45,
    radius: 6.5,
    cameraPos: [-17, 6.2, 37],
    cameraTarget: [-28, 1.4, 27],
    archetype: 'garden-circle',
    shortLabel: 'Connect Circle',
    accent: '#5c8260',
    summary:
      'A tranquil walled pond garden lined with benches, shade trees, and warm evening lanterns—built for friendship, peer support, and member wellbeing.',
    highlights: [
      'Reflective stone pond with timber foot deck',
      'Intimate circular seating for peer conversations',
      'Privacy-first community environment',
    ],
    phaseTag: 'Phase 2 Complete',
    integrationStatus: 'Connect Circle registration URL pending repo connection.',
  },
  {
    id: 'social-centre',
    name: 'InteractUp Social Centre',
    zone: 'Core Initiative · 12',
    category: 'initiative',
    position: [-48, 0, 24],
    rotation: 0.55,
    radius: 5.8,
    cameraPos: [-36, 6.8, 35],
    cameraTarget: [-48, 2.2, 24],
    archetype: 'schoolhouse',
    shortLabel: 'Social Centre',
    accent: '#6f875c',
    summary:
      'Warm schoolhouse and community courtyard representing grassroots volunteering, educational support, and verified social impact initiatives.',
    highlights: [
      'Open-air classroom benches & community garden beds',
      'Volunteer campaign hub & activity records',
      'Linked to the Community Impact Landscape',
    ],
    phaseTag: 'Architecture Ready · Wave 3 Tracker',
    integrationStatus: 'Verified volunteer records require live backend integration.',
  },
  {
    id: 'international-pavilion',
    name: 'International Exchange Pavilion',
    zone: 'Core Initiative · 13',
    category: 'initiative',
    position: [15, 0, -40],
    rotation: -0.22,
    radius: 6.8,
    cameraPos: [15, 7.6, -24],
    cameraTarget: [15, 3.2, -40],
    archetype: 'domed-pavilion',
    shortLabel: 'International',
    accent: '#3d6361',
    summary:
      'Graceful domed limestone-and-glass pavilion housing a sculpted brass terrestrial globe, international delegate lounges, and cross-border exchange rooms.',
    highlights: [
      'Physical sculptural globe (zero sci-fi neon)',
      'Global delegate conference & cultural lounge',
      'Verified international opportunity showcase',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Exchange',
    integrationStatus: 'Verified international event feed pending backend connection.',
  },

  // --- Campus Expansion, Ecosystem & Preserved Features ---
  {
    id: 'opportunity-square',
    name: 'Opportunity Square',
    zone: 'Platform Hub',
    category: 'platform',
    position: [33, 0, 19],
    rotation: -0.45,
    radius: 6.8,
    cameraPos: [22, 7.0, 31],
    cameraTarget: [33, 2.0, 19],
    archetype: 'market-square',
    shortLabel: 'Opportunities',
    accent: '#c9883b',
    summary:
      'An airy timber-and-canvas market square where internships, live projects, hackathons, competitions, fellowships, and ambassador tracks appear as physical booths.',
    highlights: [
      'Physical booths with ivory canvas canopies',
      'Filterable search & application tracker in Wave 2',
      'Zero fabricated listings—ready for live CMS feed',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Marketplace',
    integrationStatus: 'Opportunity listings API pending backend connection.',
  },
  {
    id: 'campus-partnerships',
    name: 'Campus Partnership District',
    zone: 'University Quad',
    category: 'platform',
    position: [44, 0, -29],
    rotation: -0.85,
    radius: 7.4,
    cameraPos: [30, 8.8, -16],
    cameraTarget: [44, 3.0, -29],
    archetype: 'college-quad',
    shortLabel: 'Partnerships',
    accent: '#7a5234',
    summary:
      'A miniature collegiate quad anchored by the chapter clocktower: ESTABLISH YOUR INTERACTUP CHAPTER—supporting competitions, R&D, live projects, and immersion programs.',
    highlights: [
      'Physical chapter gateway & quad courtyard',
      'Supports all 7 institutional partnership pillars',
      'Dedicated Chapter Management Hub in Wave 2',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Portal',
    integrationStatus: 'Institutional partnership form endpoint pending backend connection.',
  },
  {
    id: 'mentorship-lounge',
    name: 'Mentorship Lounge',
    zone: 'Guidance',
    category: 'platform',
    position: [1, 0, -21],
    rotation: 0,
    radius: 5.0,
    cameraPos: [10, 5.2, -13],
    cameraTarget: [1, 1.8, -21],
    archetype: 'conservatory',
    shortLabel: 'Mentorship',
    accent: '#4e6f57',
    summary:
      'A quiet glass conservatory overlooking the inner courtyard where opted-in mentors offer resume reviews, mock interviews, and leadership conversations.',
    highlights: [
      'Intimate timber meeting alcoves & garden view',
      'Opted-in verified mentor profiles only',
      'Booking & feedback workflow scheduled in Wave 2',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Booking',
    integrationStatus: 'Mentor directory & scheduling API pending backend connection.',
  },
  {
    id: 'campus-library',
    name: 'Campus Library',
    zone: 'Knowledge',
    category: 'platform',
    position: [-46, 0, -18],
    rotation: 1.45,
    radius: 6.4,
    cameraPos: [-32, 7.6, -11],
    cameraTarget: [-46, 2.8, -18],
    archetype: 'library',
    shortLabel: 'Library',
    accent: '#6b4c35',
    summary:
      'Classical warm-stone reading hall with tall oak mullions housing curated resources on speaking, leadership, valuation, case studies, AI, and entrepreneurship.',
    highlights: [
      'Two-story sunlit reading room & stepped portico',
      'Warm glowing interior bookshelves visible outside',
      'Search, bookmarks & resource reader in Wave 2',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Archive',
    integrationStatus: 'Resource CMS documents pending backend connection.',
  },
  {
    id: 'collaboration-workshop',
    name: 'Project Collaboration Workshop',
    zone: 'Builders',
    category: 'platform',
    position: [44, 0, 3],
    rotation: -1.5,
    radius: 6.0,
    cameraPos: [31, 7.0, 12],
    cameraTarget: [44, 2.4, 3],
    archetype: 'assembly-yard',
    shortLabel: 'Team Builder',
    accent: '#b5663e',
    summary:
      'An open-frame timber workshop displaying modular architectural components that assemble progressively as real project milestones are completed.',
    highlights: [
      'Project Assembly Simulator visual showcase',
      'Team matchmaking & milestone tracking in Wave 2',
      'Connected directly to Live Projects Office',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Builder',
    integrationStatus: 'Project team & milestone APIs pending backend connection.',
  },
  {
    id: 'exhibition-gallery',
    name: 'Exhibition & Memory Gallery',
    zone: 'Archive & Proof of Work',
    category: 'platform',
    position: [37, 0, -14],
    rotation: -1.2,
    radius: 6.0,
    cameraPos: [25, 6.8, -6],
    cameraTarget: [37, 2.4, -14],
    archetype: 'gallery',
    shortLabel: 'Gallery & Archive',
    accent: '#8a8275',
    summary:
      'Long travertine gallery wing uniting the Live Experience Archive (Leader Talks, Debates, Reels, Workshops) and opt-in member Personal Portfolio exhibitions.',
    highlights: [
      'Clerestory skylights & outdoor sculptural plinths',
      'Preserves all 5 archive media categories',
      'Privacy-controlled public member exhibits',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Archive',
    integrationStatus: 'Original archive media URLs pending repo connection.',
  },
  {
    id: 'streak-arena',
    name: 'Streak Arena Island',
    zone: 'Competition',
    category: 'platform',
    position: [47, 0, 20],
    rotation: -0.65,
    radius: 7.5,
    cameraPos: [62, 13.5, 34],
    cameraTarget: [47, 2.6, 20],
    archetype: 'streak-arena',
    shortLabel: 'Streak Arena',
    accent: '#c9883b',
    summary:
      'Elevated terraced stone island linked by a footbridge—architectural home for progressive block conquest, verified rankings, and the Certificate Streak Ladder.',
    highlights: [
      '3D stepped island reflecting real ownership schema',
      'Ranking order: Blocks Owned → Unique Opponents → Central Events',
      'No fabricated player ownership or fake blocks displayed',
    ],
    phaseTag: 'Architecture Ready · Schema Preview Only',
    integrationStatus: 'Server-verified ledger & auth API required before rendering live blocks.',
  },
  {
    id: 'impact-landscape',
    name: 'Community Impact Landscape',
    zone: 'Grassroots',
    category: 'platform',
    position: [-48, 0, -3],
    rotation: 1.55,
    radius: 6.8,
    cameraPos: [-35, 7.6, 7],
    cameraTarget: [-48, 2.0, -3],
    archetype: 'impact-terrace',
    shortLabel: 'Impact Terrace',
    accent: '#51764c',
    summary:
      'A lush terraced hillside orchard, stone steps, and community greenhouse designed to evolve organically alongside verified volunteer and social milestones.',
    highlights: [
      'Terraced botanical garden & glass greenhouse',
      'Evolves only from verified participation data',
      'Connected to InteractUp Social Centre',
    ],
    phaseTag: 'Phase 2 Complete · Wave 3 Data',
    integrationStatus: 'Impact tracker metrics pending live backend integration.',
  },
  {
    id: 'governance-hall',
    name: 'Leadership & Governance Hall',
    zone: 'National Core Committee',
    category: 'platform',
    position: [0, 0, -54],
    rotation: 0,
    radius: 7.8,
    cameraPos: [0, 9.2, -37],
    cameraTarget: [0, 3.6, -54],
    archetype: 'civic-hall',
    shortLabel: 'Governance Hall',
    accent: '#2c4c38',
    summary:
      'Elevated limestone colonnade overlooking the campus valley—housing the National Core Committee Directory, Certificate Verification Office, and access-controlled Career Vault.',
    highlights: [
      'Civic portico with warm limestone columns',
      'Exact-ID Public Certificate Verification desk (Wave 2)',
      'Role-based access controls for private records',
    ],
    phaseTag: 'Architecture Ready · Wave 2 Verify',
    integrationStatus: 'Committee roster, auth & certificate ID verification API pending.',
  },
];

/**
 * Winding stone pathways connecting the campus into one continuous walkable world.
 * Points are [x, z] pairs sampled smoothly as ribbon/paver paths.
 */
export const CAMPUS_PATHS = [
  { width: 4.2, points: [[0, 44], [0, 28], [0, 14], [0, 0]] }, // Main Entrance Axis
  { width: 3.1, points: [[0, 0], [0, -21], [-2, -30], [-9, -38], [0, -54]] }, // North Governance Axis
  { width: 2.8, points: [[0, 0], [-9, 8], [-15, 14], [-28, 27], [-48, 24]] }, // SW Student -> Garden -> Social
  { width: 2.8, points: [[0, 0], [-12, -1], [-23, -2], [-36, 10], [-48, -3]] }, // W Mind Nutrients -> Live Projects -> Impact
  { width: 2.8, points: [[0, 0], [10, 8], [15, 14], [33, 19], [47, 20]] }, // SE Fluency -> Opportunity -> Streak Arena
  { width: 3.0, points: [[0, 0], [14, -1], [26, -2], [44, 3]] }, // E InspireTalk -> Collaboration
  { width: 2.6, points: [[0, 0], [-8, -10], [-16, -18], [-32, -16], [-46, -18]] }, // NW Professionals -> Branding -> Library
  { width: 2.6, points: [[0, 0], [11, -11], [21, -21], [37, -14], [44, -29]] }, // NE Theatre -> Gallery -> Partnerships
  { width: 2.4, points: [[-16, -18], [-25, -26], [-34, -34], [-9, -38]] }, // Blueprint -> Startup Loop
  { width: 2.4, points: [[-9, -38], [4, -39], [15, -40], [32, -36], [44, -29]] }, // North Global Exchange Loop
  { width: 2.2, points: [[26, -2], [32, -8], [37, -14]] }, // Auditorium -> Gallery
  { width: 2.2, points: [[33, 19], [39, 11], [44, 3]] }, // Opportunity -> Collaboration
  { width: 2.2, points: [[-36, 10], [-36, -3], [-32, -16]] }, // Live Projects -> Branding
];

/**
 * Shallow organic reflecting stream crossing NW -> SE with timber footbridges.
 */
export const STREAM_POINTS = [
  [-68, -28],
  [-48, -30],
  [-28, -25],
  [-14, -12],
  [2, -8],
  [18, -10],
  [30, 8],
  [38, 28],
  [54, 48],
  [68, 56],
];

export const BRIDGE_LOCATIONS = [
  { position: [-18.5, 0, -16.5], rotation: 0.72, width: 3.1, length: 7.2 },
  { position: [0, 0, -8.3], rotation: 0.08, width: 3.4, length: 6.8 },
  { position: [25.5, 0, -2.5], rotation: 1.48, width: 3.0, length: 6.2 },
  { position: [38.5, 0, 20.0], rotation: 0.25, width: 3.2, length: 8.6 }, // Bridge onto Streak Arena Island
];

/**
 * Ambient and interactive human characters distributed across campus.
 * Strictly fictional ambient representations — never presented as real members.
 */
export const CHARACTER_SPAWNS = [
  // Courtyard conversations
  { id: 'c-1', role: 'student', activity: 'talk', pos: [-3.4, 0, 3.2], rot: 1.1, label: 'Peer Discussion' },
  { id: 'c-2', role: 'student', activity: 'talk', pos: [-1.8, 0, 4.1], rot: -2.1 },
  { id: 'c-3', role: 'mentor', activity: 'gesture', pos: [4.2, 0, -2.4], rot: -1.3, label: 'Campus Guide', interactive: true, targetLocation: 'courtyard' },
  { id: 'c-4', role: 'professional', activity: 'talk', pos: [2.8, 0, -3.5], rot: 1.8 },
  { id: 'c-5', role: 'student', activity: 'sit', pos: [2.95, 0, 7.0], rot: 0.4 - Math.PI },
  { id: 'c-6', role: 'volunteer', activity: 'idle', pos: [-4.6, 0, -2.8], rot: 0.7 },

  // Walking along pathways
  { id: 'w-1', role: 'student', activity: 'walk', path: [[0, 25], [0, 12], [0, 2]], speed: 0.045, offset: 0.1 },
  { id: 'w-2', role: 'professional', activity: 'walk', path: [[-15, -17], [-6, -8], [2, 0], [15, 13]], speed: 0.032, offset: 0.35 },
  { id: 'w-3', role: 'founder', activity: 'walk', path: [[-9, -35], [-21, -28], [-32, -31]], speed: 0.04, offset: 0.6 },
  { id: 'w-4', role: 'speaker', activity: 'walk', path: [[14, -1], [23, -2], [35, -10]], speed: 0.038, offset: 0.25 },
  { id: 'w-5', role: 'student', activity: 'walk', path: [[-26, 25], [-16, 15], [-4, 4]], speed: 0.036, offset: 0.8 },
  { id: 'w-6', role: 'volunteer', activity: 'walk', path: [[-44, 21], [-34, 14], [-25, 2]], speed: 0.034, offset: 0.48 },
  { id: 'w-7', role: 'mentor', activity: 'walk', path: [[1, -20], [12, -11], [20, -19]], speed: 0.03, offset: 0.15 },
  { id: 'w-8', role: 'student', activity: 'walk', path: [[15, 15], [28, 18], [41, 19]], speed: 0.04, offset: 0.72 },
  { id: 'w-9', role: 'professional', activity: 'walk', path: [[15, -36], [2, -36], [-8, -36]], speed: 0.035, offset: 0.5 },

  // Contextual groups around signature buildings
  { id: 'g-1', role: 'speaker', activity: 'present', pos: [14.5, 0.35, 19.6], rot: 0.15, label: 'Impromptu Stage', interactive: true, targetLocation: 'fluency-studio' },
  { id: 'g-2', role: 'student', activity: 'idle', pos: [13.2, 0, 22.0], rot: 2.8 },
  { id: 'g-3', role: 'student', activity: 'talk', pos: [15.8, 0, 22.2], rot: -2.6 },

  { id: 'g-4', role: 'student', activity: 'talk', pos: [-11.5, 0, 17.6], rot: -0.9 },
  { id: 'g-5', role: 'student', activity: 'talk', pos: [-13.2, 0, 18.2], rot: 1.6 },

  { id: 'g-6', role: 'speaker', activity: 'present', pos: [22.2, 0.6, -2.0], rot: -Math.PI / 2, label: 'InspireTalk Preview', interactive: true, targetLocation: 'inspiretalk' },
  { id: 'g-7', role: 'professional', activity: 'talk', pos: [18.6, 0, -4.6], rot: 0.4 },
  { id: 'g-8', role: 'student', activity: 'idle', pos: [19.0, 0, 1.2], rot: -0.5 },

  { id: 'g-9', role: 'founder', activity: 'gesture', pos: [-9.0, 0, -32.2], rot: 0.2, label: 'Startup Terrace', interactive: true, targetLocation: 'startup-district' },
  { id: 'g-10', role: 'founder', activity: 'talk', pos: [-7.2, 0, -32.8], rot: -1.8 },

  { id: 'g-11', role: 'student', activity: 'talk', pos: [-28.0, 0, 22.5], rot: 0.4 },
  { id: 'g-12', role: 'student', activity: 'talk', pos: [-26.2, 0, 23.2], rot: -2.2 },

  { id: 'g-13', role: 'mentor', activity: 'talk', pos: [1.8, 0, -17.5], rot: -2.5 },
  { id: 'g-14', role: 'student', activity: 'idle', pos: [0.4, 0, -17.8], rot: 0.9 },

  { id: 'g-15', role: 'professional', activity: 'talk', pos: [14.5, 0, -34.2], rot: -0.4 },
  { id: 'g-16', role: 'volunteer', activity: 'idle', pos: [-43.5, 0, 22.2], rot: 1.0 },
  { id: 'g-17', role: 'student', activity: 'gesture', pos: [31.5, 0, 14.2], rot: 2.3 },
  { id: 'g-18', role: 'mentor', activity: 'idle', pos: [0, 0, 32.8], rot: 0, label: 'Welcome Host', interactive: true, targetLocation: 'gateway' },
];

export const LOCATION_BY_ID = Object.fromEntries(CAMPUS_LOCATIONS.map((l) => [l.id, l]));
