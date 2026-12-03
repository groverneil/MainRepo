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
      'Detects and diagnoses attacks on LLM agents across the LLM, A2A and MCP hops, then helps the agent recover.',
    bullets: [
      'Simulator that generates labeled agent tool-call traces with attacks injected at 3 hops.',
      'MLP, logistic-regression, kNN, gradient-boosting and stacking monitors: attack-cause macro-F1 0.68 → 0.98.',
      'Hardened MCP tool calls with request/response signing, write-only audit logs and telemetry.',
    ],
    tags: ['Python', 'PyTorch', 'scikit-learn', 'MCP', 'A2A', 'Parquet'],
    links: { github: 'https://github.com/Ion2134/CSE291A_Project5' },
    // Attack-cause macro-F1 from the repo's sweep summaries
    // (sim/testing/results/<sweep>/summary/results.csv). Results are still
    // WIP: update these when the final sweep is chosen.
    chart: {
      title: 'Attack-cause macro-F1',
      bars: [
        { label: 'Naive baseline', note: 'majority-class guess', value: 0.27, kind: 'naive' },
        { label: 'First monitor', note: 'MLP', value: 0.68 },
        { label: 'Final monitor', note: 'LogReg + memory features', value: 0.98, kind: 'best' },
      ],
    },
    mediaAlt: 'Bar chart of attack-cause macro-F1: naive baseline 0.27, first monitor 0.68, final monitor 0.98',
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
