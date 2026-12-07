import { projects, lumioHow } from './projects'
import { profile } from './profile'

const winsDrawer = {
  eyebrow: 'Wins & milestones',
  title: 'Proof, not just projects',
  intro: 'Hackathons and programmes where the work got tested against a clock and a panel.',
  blocks: [
    {
      type: 'list',
      heading: 'Hackathons',
      items: [
        ['Swift Coding Ideathon · 2nd Place', 'SRM iOS Development Center, October 2026.'],
        ['THREX 2026', 'Hackathon build sprint.'],
      ],
    },
    {
      type: 'list',
      heading: 'Programmes',
      items: [['Mitacs Globalink 2027', 'Candidate for the research internship programme.']],
    },
    {
      type: 'chips',
      heading: 'Certifications',
      items: ['NPTEL · Data Structures & Algorithms', 'Google Cloud Gen AI Academy', 'Techformers 1.0'],
    },
  ],
}

const views = [
  {
    id: 'overview',
    nav: 'overview',
    theme: { base1: '#086788', base2: '#041B2D', a1: '#FF7B54', a2: '#D8315B', accent: '#4ADE80', orb: [62, 34] },
    kicker: 'Overview',
    title: ['Engineering Intelligence', 'Into Everyday Space.'],
    sub: 'AI undergrad & full-stack builder crafting computer vision, spatial audio, and real-time security systems. Pick a node below to shift the lens.',
    ctas: [
      { label: 'Explore Projects', to: 'lumio', primary: true },
      { label: 'Get in touch', to: 'socials' },
    ],
    cards: [
      {
        tag: 'Currently building',
        chip: 'iOS • Ongoing',
        title: 'Lumio',
        body: 'Turning an iPhone into a spatial sonar that translates surroundings into 3D audio and haptic awareness.',
        goto: { label: 'Open landing', to: 'lumio' },
        drawer: { ...lumioHow, goto: { label: 'Open the Lumio landing', to: 'lumio' } },
      },
      {
        tag: 'Recent win',
        chip: '2nd Place',
        title: 'Swift Coding Ideathon',
        body: 'SRM iOS Development Center (Oct 2026), plus a Mitacs Globalink 2027 candidate.',
        drawer: winsDrawer,
      },
    ],
  },
  {
    id: 'projects',
    nav: 'projects',
    theme: { base1: '#086788', base2: '#041B2D', a1: '#38BDF8', a2: '#D8315B', accent: '#4ADE80', orb: [56, 38] },
    kicker: 'Projects',
    title: ['Pick A Node,', 'Shift The Lens.'],
    sub: 'Each build gets its own landing page, colour and story. Choose one from the dock or the index, or press 1–5.',
    ctas: [{ label: 'Start with Lumio', to: 'lumio', primary: true }],
    cards: [
      { kind: 'index', tag: 'Index', chip: `${projects.length} builds` },
      {
        tag: 'How to explore',
        chip: '3 levels',
        title: 'Peek, then go deep',
        body: 'The dock switches the whole landing. These cards give you a peek. Click one to open the full drawer with architecture and edge cases.',
      },
    ],
  },
  {
    id: 'lab',
    nav: 'lab',
    theme: { base1: '#0E4D5A', base2: '#04161B', a1: '#A3E635', a2: '#22D3EE', accent: '#BEF264', orb: [60, 30] },
    kicker: 'Lab',
    title: ['Where Prototypes', 'Get Loud.'],
    sub: 'Signal processing, on-device vision and browser extensions: the toolbox behind every node, and the side experiments it produced.',
    ctas: [{ label: 'See it on GitHub', href: profile.github, primary: true }],
    cards: [
      {
        kind: 'chips',
        tag: 'Toolbox',
        chip: 'Daily drivers',
        items: ['Swift', 'Python', 'JavaScript', 'React', 'FastAPI', 'MediaPipe', 'DistilBERT', 'Three.js', 'Web Audio', 'vDSP', 'Chrome MV3', 'Vite'],
      },
      {
        kind: 'rows',
        tag: 'Open experiments',
        chip: 'Playable',
        items: [
          { k: 'Sonar simulator', v: 'Three.js iPhone, Web Audio chirps, canvas radar', to: 'lumio' },
          { k: 'Parametric sign guide', v: 'SVG hands generated in code', to: 'signspeak' },
          { k: 'Inbox scanner', v: 'MV3 extension, one-click scans', to: 'phishtrack' },
        ],
      },
    ],
  },
  {
    id: 'socials',
    nav: 'socials',
    theme: { base1: '#173A7A', base2: '#060F2A', a1: '#60A5FA', a2: '#E879F9', accent: '#93C5FD', orb: [64, 32] },
    kicker: 'Socials & credentials',
    title: ["Let's Build", 'Something Real.'],
    sub: 'Open to internships, research collaborations and hackathon teams. One click and you’ve reached me.',
    ctas: [
      { label: 'Copy email', copy: profile.email, primary: true },
      { label: 'LinkedIn', href: profile.linkedin },
    ],
    cards: [
      {
        kind: 'socials',
        tag: 'Reach out',
        chip: 'Open to work',
        items: [
          { icon: 'mail', label: 'Email · tap to copy', handle: profile.email, copy: profile.email, wide: true },
          { icon: 'github', label: 'GitHub', handle: profile.githubHandle, href: profile.github },
          { icon: 'linkedin', label: 'LinkedIn', handle: 'Connect', href: profile.linkedin },
          { icon: 'instagram', label: 'Instagram', handle: profile.igHandle, href: profile.instagram },
        ],
      },
      {
        kind: 'badges',
        tag: 'Credentials',
        chip: 'Earned',
        items: [
          { k: 'NPTEL', v: 'Data Structures & Algorithms' },
          { k: 'Google Cloud', v: 'Gen AI Academy' },
          { k: 'Techformers', v: '1.0' },
          { k: 'Swift Ideathon', v: '2nd Place · 2026' },
        ],
      },
    ],
  },
]

export const scenes = Object.fromEntries(
  [...views, ...projects.map(p => ({ ...p, nav: 'projects' }))].map(s => [s.id, s])
)

export const projectIds = projects.map(p => p.id)
export { projects }
