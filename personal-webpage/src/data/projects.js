import CubeVideo from '../Pics/cube-solve.mp4';
import CubePoster from '../Pics/cube-poster.webp';
import AuctionEval from '../Pics/auction-eval.webp';
import ReviewRaven from '../Pics/review-raven.webp';

// Featured projects render as full cards. A card without `image`/`video`
// gets a generated title card instead.
export const featured = [
  {
    title: 'A2A Agent Recovery Pipeline',
    date: 'Nov 2026',
    badge: 'Team project',
    summary:
      'End-to-end resilience and integrity layer for banking LLM agents: monitors are one component in a larger hardening, mandate-binding, and rollback system designed to maximize task correctness, eliminate silent failures, and minimize hard failures with low overhead.',
    bullets: [
      'Layered defense combining MCP request/response signing, single-use signed mandates, and majority-vote tool-call monitors (with SQLite state-store rollback).',
      'On hard tasks, lifted mean task correctness 43.2% → 85.6% (hard3 → hard6) and cut silent failures 55.1% → 4.2% (down to 0.0% in same-seed GLM runs).',
      'Same-seed GLM ablation showed signed mandate binding + retry moved correctness from 70.0% → 92.5% while holding hard failures low (7.5%).',
    ],
    tags: ['Python', 'PyTorch', 'scikit-learn', 'SQLite', 'MCP', 'A2A'],
    links: { github: 'https://github.com/Ion2134/CSE291A_Project5' },
    // Mean task_correct_rate across hard-task runs (baseline.json):
    //   unprotected: hard3-* (9 runs) = 0.432
    //   no mandate binding: recovery-triton-teammate = 0.700
    //   full recovery + mandate binding: hard6-* (4 runs) = 0.856
    chart: {
      title: 'Task correctness (hard tasks)',
      bars: [
        { label: 'Unprotected', note: 'hard3 mean (9 runs)', value: 0.43, kind: 'naive' },
        { label: 'Hardening + monitors', note: 'no mandate binding', value: 0.70 },
        { label: 'Full recovery', note: 'hard6 mean (4 runs)', value: 0.86, kind: 'best' },
      ],
    },
    mediaAlt: 'Bar chart of task correctness on hard tasks: unprotected 0.43, hardening plus monitors 0.70, full recovery 0.86',
  },
  {
    title: "N×N Rubik's Cube Solver",
    date: 'Nov 2026',
    summary:
      'A cube model generated from geometry for any n ≥ 2, with a commutator solver and an animated 3D viewer.',
    bullets: [
      'Solves any legal scramble of any n×n×n cube with pure 3-cycle commutators in about 6n² moves, in polynomial time and memory.',
      'SiGN-notation parser and printer, seeded scrambles, and an Open3D viewer with play, step and speed controls.',
    ],
    tags: ['Python', 'Algorithms', 'Group Theory', 'Open3D', 'pytest'],
    links: { github: 'https://github.com/groverneil/CSE-202-Proj' },
    video: CubeVideo,
    poster: CubePoster,
    mediaAlt: 'A 5×5 cube being solved move by move in the 3D viewer',
  },
  {
    title: 'AuctionAgent',
    date: 'Mar 2026',
    badge: 'Team project',
    summary:
      'A reinforcement-learning bidder for multi-agent sequential auctions with budgets.',
    bullets: [
      'Built the auction environment (20 items, 9 bidders) and trained a policy-gradient agent for budget-aware bidding.',
      'Beat 8 hand-crafted heuristic bidders, ranking 1st on all 10 evaluation seeds and winning ~20% of items.',
    ],
    tags: ['Python', 'Reinforcement Learning', 'Policy Gradients'],
    links: { github: 'https://github.com/groverneil/AuctionAgent' },
    image: AuctionEval,
    mediaAlt: 'Bar chart: the RL agent wins the most rounds per auction of all 9 bidders',
    mediaFit: 'contain',
  },
  {
    title: 'Review Raven',
    date: 'Jan 2025',
    badge: '2nd Place · Justice Track, CruzHacks 2025',
    summary:
      'Aggregates reviews from Google Maps, Facebook and more into actionable sentiment insights for small businesses.',
    bullets: [
      'Selenium scrapers and a Node.js/Express backend feeding a GPT-4o-mini + Langflow pipeline.',
      'Emotion-level analysis with the NRC Emotion Lexicon.',
    ],
    tags: ['Node.js', 'Express', 'GPT-4o-mini', 'Langflow', 'Selenium'],
    links: { demo: 'https://devpost.com/software/review-raven' },
    image: ReviewRaven,
    mediaAlt: 'Review Raven logo',
    mediaFit: 'contain',
  },
];

const mainRepo = 'https://github.com/groverneil/MainRepo/tree/main';

// Older or smaller projects, shown as a compact list.
export const more = [
  {
    title: 'MathToText',
    date: 'Jan 2025',
    summary: 'CV model that classifies handwritten math characters (pretrained ResNet, 75% test accuracy).',
    link: `${mainRepo}/MathToText`,
  },
  {
    title: 'Study Buddy · CruzHacks 2024',
    date: 'Jan 2024',
    summary: 'React Native app for finding and booking campus study spots in real time; backend on Google Cloud Run.',
    link: 'https://devpost.com/software/studybuddy-vmk5xi',
  },
  {
    title: 'FinBot',
    date: 'Sept 2023',
    summary: 'Finance chatbot with a neural-network intent model behind a Python API and a React chat UI.',
    link: `${mainRepo}/fin_bot_frontend`,
  },
  {
    title: 'UCSC Dining Hall Bot',
    date: 'July 2023',
    summary: 'Discord bot that scrapes and answers questions about UCSC dining-hall menus.',
    link: `${mainRepo}/ucsc-dh-menu-scrape-bot`,
  },
  {
    title: 'Summoners War Rune Optimizer',
    date: 'Dec 2022',
    summary: 'Calculator that scores rune stat efficiency to help players gear their monsters.',
    link: 'https://github.com/groverneil/SummonersWar-Rune-Eff-Calc',
  },
  {
    title: 'Indeed Internship Scraper',
    date: 'Dec 2022',
    summary: 'Selenium + BeautifulSoup scraper run daily by cron, collecting Python internship listings into CSVs.',
    link: `${mainRepo}/Indeed-Scraping-Project`,
  },
];
