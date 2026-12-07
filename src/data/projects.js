const lumioHow = {
  eyebrow: 'Lumio · How it works',
  title: 'An acoustic pipeline in your pocket',
  intro:
    'Lumio broadcasts inaudible near-ultrasonic chirps from the iPhone speakers, then times the echoes across three built-in microphones. Everything runs on-device through Apple Silicon and the Accelerate framework.',
  blocks: [
    {
      type: 'stats',
      items: [
        { k: '18–22 kHz', v: 'linear chirp sweep, inaudible to adults' },
        { k: '~4.3 cm', v: 'theoretical range resolution' },
        { k: '<18 ms', v: 'on-device processing latency' },
        { k: '3 mics', v: 'TDOA for left / center / right' },
      ],
    },
    {
      type: 'pipeline',
      heading: 'Signal chain',
      items: [
        ['Capture', 'AVAudioSession in .measurement mode with AGC and echo suppression off'],
        ['Band-pass', '17.5 – 22.5 kHz window around the chirp'],
        ['Leakage gate', 'direct speaker-to-mic bleed is gated out'],
        ['Matched filter', 'vDSP FFT cross-correlation against the chirp template'],
        ['TGC', 'time-gain compensation lifts distant echoes'],
        ['CFAR', 'constant false-alarm-rate peak detection'],
        ['TDOA', 'Δt = (d · sin θ) / c across the 3-mic array'],
        ['Deliver', 'CoreHaptics rhythms, 3D spatial audio, VoiceOver'],
      ],
    },
    {
      type: 'note',
      text: 'Sound doesn’t care about lighting or camera framing, so Lumio keeps working in complete darkness.',
    },
  ],
}

const lumioUnder = {
  eyebrow: 'Lumio · Edge cases & stack',
  title: 'Where single sensors fail, fusion holds',
  intro:
    'On iPhone Pro models Lumio cross-checks sonar against the built-in LiDAR scanner, so one sensor covers the other’s blind spots without any external add-on.',
  blocks: [
    {
      type: 'list',
      heading: 'Edge cases handled',
      items: [
        ['Glass windows', 'LiDAR passes straight through glass, but the ultrasound bounces back.'],
        ['Velvet curtains', 'Heavy fabric soaks up ultrasound, and LiDAR still sees it.'],
        ['Noisy rooms', 'CFAR keeps the false-alarm rate constant as background noise changes.'],
        ['Far walls', 'Time-gain compensation stops distant echoes from vanishing.'],
      ],
    },
    {
      type: 'chips',
      heading: 'iOS core',
      items: ['Swift', 'AVAudioEngine', 'AVAudioSession', 'Accelerate · vDSP', 'CoreHaptics', 'CoreMotion'],
    },
    {
      type: 'chips',
      heading: 'Interactive showcase',
      items: ['Three.js iPhone model', 'Web Audio chirp synth', 'Canvas radar simulator'],
    },
    {
      type: 'note',
      text: 'Lumio is an aid for spatial awareness. It doesn’t replace a white cane, guide dog, or orientation-and-mobility training.',
    },
  ],
}

export const projects = [
  {
    id: 'lumio',
    num: '01',
    name: 'Lumio',
    icon: 'radar',
    dockTag: 'iPhone spatial sonar',
    theme: { base1: '#0B4F6C', base2: '#03141F', a1: '#FFB547', a2: '#FF6B35', accent: '#FFC876', orb: [64, 30] },
    kicker: 'iOS • Ongoing',
    title: ['See Space', 'With Sound.'],
    sub: 'Lumio turns the speakers and mics already inside an iPhone into an active sonar, so blind and low-vision users can feel walls, doorways and obstacles through 3D audio and haptics.',
    ctas: [
      { label: 'View on GitHub', href: 'https://github.com/vardaan03/Lumio', primary: true },
      { label: 'Inspect Architecture', open: 0 },
    ],
    cards: [
      {
        tag: 'What it does',
        chip: 'iOS • Ongoing',
        title: 'An iPhone that hears the room',
        body: 'Inaudible chirps go out, echoes come back to three mics, and the timing becomes left, center and right awareness.',
        drawer: lumioHow,
      },
      {
        tag: 'Live proof / Stack',
        chip: '$0 hardware',
        title: 'No canes, dongles or wearables',
        body: 'Swift and Accelerate on the phone, plus a Three.js + Web Audio simulator for the web.',
        stack: ['Swift', 'vDSP', 'CoreHaptics', 'Three.js'],
        links: [{ label: 'GitHub repo', href: 'https://github.com/vardaan03/Lumio' }],
        drawer: lumioUnder,
      },
    ],
  },
  {
    id: 'signspeak',
    num: '02',
    name: 'SignSpeak',
    icon: 'hand',
    dockTag: 'Real-time ASL to text',
    theme: { base1: '#0F3D4C', base2: '#070B24', a1: '#8B5CF6', a2: '#14B8A6', accent: '#A78BFA', orb: [58, 44] },
    kicker: 'Web • Live',
    title: ['Real-Time Sign Language,', 'Zero Friction.'],
    sub: 'A browser-native computer vision pipeline that reads hand and face landmarks from your webcam and turns them into live English text, with no install and no server.',
    ctas: [
      { label: 'Try Live App', href: 'https://signspeak-iota.vercel.app', primary: true },
      { label: 'Inspect Architecture', open: 0 },
    ],
    cards: [
      {
        tag: 'What it does',
        chip: 'Web • Live',
        title: 'Fingerspelling, read in real time',
        body: 'Spells A–Z and body-relative signs like Think and Eat, whatever your hand size, angle or distance from the camera.',
        drawer: {
          eyebrow: 'SignSpeak · How it works',
          title: 'From webcam frames to words',
          intro:
            'Everything runs in the browser on WebAssembly. Raw landmarks are smoothed, turned into joint angles, classified, and checked against disambiguation rules before a letter is committed.',
          blocks: [
            {
              type: 'stats',
              items: [
                { k: 'A–Z', v: 'full fingerspelling alphabet' },
                { k: '20', v: 'frame buffered prediction engine' },
                { k: '2', v: 'landmark models fused (hand + face)' },
                { k: '0', v: 'servers, all on-device in WASM' },
              ],
            },
            {
              type: 'pipeline',
              heading: 'Recognition pipeline',
              items: [
                ['Webcam', 'frames captured straight in the browser'],
                ['Landmarks', 'MediaPipe HandLandmarker + FaceLandmarker'],
                ['Smoothing', 'EMA filter on raw 3D landmarks'],
                ['Features', 'PIP, MCP and thumb joint angles, not raw coordinates'],
                ['Classify', 'Fingerpose + a custom LandmarkAnalyzer'],
                ['Disambiguate', 'explicit rules for look-alike letters'],
                ['Confirm', '20-frame buffer + hold-to-confirm ring'],
                ['Output', 'committed letters stream into English text'],
              ],
            },
          ],
        },
      },
      {
        tag: 'Live proof / Stack',
        chip: 'Deployed',
        title: 'signspeak-iota.vercel.app',
        body: 'Vanilla ES modules and Vite, with MediaPipe Tasks running on WebAssembly.',
        stack: ['MediaPipe', 'Fingerpose', 'WASM', 'Vite'],
        links: [
          { label: 'Try live', href: 'https://signspeak-iota.vercel.app' },
          { label: 'GitHub', href: 'https://github.com/vardaan03/signspeak-asl' },
        ],
        drawer: {
          eyebrow: 'SignSpeak · Edge cases',
          title: 'The hard parts of reading hands',
          intro: 'Most of the work went into the cases where naive landmark matching falls apart.',
          blocks: [
            {
              type: 'list',
              heading: 'Edge cases handled',
              items: [
                ['A / S / E / T', 'In a closed fist the thumb is hidden, so its position relative to the index PIP is checked explicitly.'],
                ['Resting hands', 'An invisible signing region and a hold-to-confirm timer ignore hands at rest.'],
                ['Jitter', 'EMA smoothing plus a 20-frame buffer stop letters flickering.'],
                ['Rotation & scale', 'Joint angles stay the same whatever the hand size, rotation or distance.'],
                ['J and Z', 'A sliding-window trajectory tracker is in place for letters that need motion.'],
              ],
            },
            {
              type: 'chips',
              heading: 'Stack',
              items: ['MediaPipe Tasks Vision', 'Fingerpose', 'Vanilla JS (ES modules)', 'Vite', 'Parametric SVG sign guide'],
            },
          ],
        },
      },
    ],
  },
  {
    id: 'phishtrack',
    num: '03',
    name: 'PhishTrack',
    icon: 'shield',
    dockTag: 'AI phishing detection',
    theme: { base1: '#0A3A5C', base2: '#05101F', a1: '#F43F5E', a2: '#3B82F6', accent: '#FB7185', orb: [70, 36] },
    kicker: 'Security • Full-stack',
    title: ['Catch The Hook', 'Before The Click.'],
    sub: 'Three detection engines (DistilBERT intent analysis, email header forensics and URL inspection) combined into one live risk score, right from your inbox.',
    ctas: [
      { label: 'View on GitHub', href: 'https://github.com/vardaan03/PhishTrack', primary: true },
      { label: 'Inspect Architecture', open: 0 },
    ],
    cards: [
      {
        tag: 'What it does',
        chip: 'Real-time',
        title: 'One risk score, three engines',
        body: 'Scan an email or URL from the dashboard or the Chrome extension, and get a SAFE, SUSPICIOUS or CRITICAL verdict in under a second.',
        drawer: {
          eyebrow: 'PhishTrack · Scoring',
          title: 'A weighted, multi-layer verdict',
          intro:
            'Each scan goes through three independent engines on a FastAPI server. Their scores are weighted into one 0–100 risk number.',
          blocks: [
            {
              type: 'table',
              heading: 'Detection layers',
              cols: ['Layer', 'Technique', 'Weight'],
              rows: [
                ['AI intent', 'DistilBERT NLP + semantic phishing patterns', '60%'],
                ['Header forensics', 'SPF, DKIM, DMARC + Reply-To mismatch', '20%'],
                ['URL analysis', 'Typosquatting, raw IP URLs, risky TLDs', '20%'],
              ],
            },
            {
              type: 'stats',
              items: [
                { k: '< 30', v: 'SAFE' },
                { k: '30 – 60', v: 'SUSPICIOUS' },
                { k: '> 60', v: 'CRITICAL' },
                { k: '< 1 s', v: 'inference, latency tracked per scan' },
              ],
            },
          ],
        },
      },
      {
        tag: 'Live proof / Stack',
        chip: 'MIT',
        title: 'Server, dashboard, extension',
        body: 'A FastAPI backend with a threat-analytics dashboard and a Manifest V3 extension for one-click inbox scans.',
        stack: ['Python', 'FastAPI', 'DistilBERT', 'Chrome MV3'],
        links: [{ label: 'GitHub repo', href: 'https://github.com/vardaan03/PhishTrack' }],
        drawer: {
          eyebrow: 'PhishTrack · Beyond the score',
          title: 'Built for attackers who try to hide',
          intro: 'Phishing kits fight back, so the scanner has to look past the first page it lands on.',
          blocks: [
            {
              type: 'list',
              heading: 'What it catches',
              items: [
                ['Business email compromise', 'Reply-To mismatches against the sender domain.'],
                ['Live URL scraping', 'URL-only scans fetch the page and analyse the content in real time.'],
                ['Anti-evasion', 'Spots the Cloudflare and anti-bot shields phishing sites use to dodge scanners.'],
                ['Urgency tactics', 'Semantic patterns flag pressure language and social-engineering hooks.'],
              ],
            },
            {
              type: 'chips',
              heading: 'Stack',
              items: ['Python 3.10+', 'FastAPI', 'Hugging Face DistilBERT', 'Chrome Extension MV3', 'Web dashboard'],
            },
          ],
        },
      },
    ],
  },
  {
    id: 'traderadar',
    num: '04',
    name: 'TradeRadar',
    icon: 'chart',
    dockTag: 'Market signal tracker',
    placeholder: true,
    theme: { base1: '#064E3B', base2: '#021714', a1: '#22C55E', a2: '#EAB308', accent: '#86EFAC', orb: [60, 28] },
    kicker: 'Fintech • Case study soon',
    title: ['Market Signals,', 'Minus The Noise.'],
    sub: 'A radar for the markets that tracks movement and surfaces what’s worth a second look. The full write-up is coming soon.',
    ctas: [{ label: 'Get in touch', to: 'socials', primary: true }],
    cards: [
      {
        tag: 'What it does',
        chip: 'In progress',
        title: 'Signals over screen-time',
        body: 'Watches the market so you don’t have to stare at charts all day.',
      },
      {
        tag: 'Live proof / Stack',
        chip: 'Soon',
        title: 'Write-up in progress',
        body: 'The repo, demo and architecture notes will go here once they’re public.',
      },
    ],
  },
  {
    id: 'realestate',
    num: '05',
    name: 'Real Estate Web',
    icon: 'home',
    dockTag: 'Property web experience',
    placeholder: true,
    theme: { base1: '#2E2A5C', base2: '#110B1F', a1: '#F472B6', a2: '#FDBA74', accent: '#F9A8D4', orb: [66, 40] },
    kicker: 'Web • Case study soon',
    title: ['Find The Place,', 'Skip The Friction.'],
    sub: 'A real-estate web experience built for fast browsing, with clean listings and no clutter. The full write-up is coming soon.',
    ctas: [{ label: 'Get in touch', to: 'socials', primary: true }],
    cards: [
      {
        tag: 'What it does',
        chip: 'Web',
        title: 'Listings without the clutter',
        body: 'A focused property-browsing experience where finding the place comes first.',
      },
      {
        tag: 'Live proof / Stack',
        chip: 'Soon',
        title: 'Write-up in progress',
        body: 'The live link and stack details will go here soon.',
      },
    ],
  },
]

export { lumioHow }
