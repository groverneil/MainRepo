import ZyraLogo from '../Pics/zyra-logo.webp';
import DabblLogo from '../Pics/dabbl_logo.webp';
import TacsVideo from '../Pics/t2m_mp4.mp4';
import TacsPoster from '../Pics/tacs-poster.webp';

// Newest first. `logo` is an image; `monogram` is a text fallback badge.
const experience = [
  {
    role: 'Software Developer Intern',
    org: 'IBM',
    monogram: 'IBM',
    location: 'Austin, TX',
    dates: 'June 2026 – Sept 2026',
    bullets: [
      'Built an Apache Flink notification-policy template for ChatOps (Java/Maven backend, React UI) on OpenShift, and led its end-to-end testing.',
      'Designed the Email connector for distributed, event-driven alert routing over Kafka (IBM App Connect), alongside Slack and Teams.',
      // A bullet can be a string, or a list of strings and { text, href } links.
      [
        'Prototyped a migration script for ',
        { text: 'IBM Concert Operate', href: 'https://www.ibm.com/products/concert/operate' },
        ' 5.2 that decouples legacy policies into alert groups → incidents → notifications.',
      ],
      'Wrote ~100 unit, integration, and stress tests in a 3-intern squad, validating notification policies and connectors end to end.',
    ],
    tags: ['Java', 'Apache Flink', 'Kafka', 'React', 'OpenShift', 'Maven'],
  },
  {
    role: 'AI Engineer',
    org: 'Zyra AI',
    logo: ZyraLogo,
    location: 'San Jose, CA',
    dates: 'Dec 2024 – June 2026',
    bullets: [
      'Built a full-stack TypeScript multi-agent system on Gemini 3, cutting college-roadmap creation from hours to under 15 minutes.',
      'Owned real-time voice agents (Twilio, LiveKit, Deepgram/Whisper ASR) with webhook orchestration synced to a live whiteboard.',
      'Architected agentic chatbots with MCP-backed tools, raising explainability-aligned response accuracy to 95%.',
      'Built RAG recommendation workflows and multithreaded LangChain ingestion agents, achieving a 10× retrieval speedup.',
    ],
    tags: ['TypeScript', 'Gemini', 'MCP', 'LangChain', 'RAG', 'LiveKit', 'Twilio'],
  },
  {
    role: 'ML Researcher',
    org: 'TACS Lab, UC Santa Cruz',
    monogram: 'UCSC',
    monogramColor: '#003c6c',
    video: TacsVideo,
    poster: TacsPoster,
    videoAlt: 'Animated 2 m temperature field over the continental US',
    videoCaption: '2 m temperature over the continental US (ERA5 → HRRR downscaling)',
    location: 'Santa Cruz, CA',
    dates: 'Apr 2025 – Jan 2026',
    bullets: [
      'Built and fine-tuned diffusion models and U-Nets in PyTorch to downscale ERA5 weather data into high-resolution HRRR forecasts.',
      'Ran distributed training on the DERECHO HPC cluster (A100 GPUs) with checkpointing and gradient clipping.',
      'With Rice University, applied VAEs to model battery leaching efficiency; optimized to run 50+ configurations in under a minute.',
    ],
    tags: ['PyTorch', 'Diffusion Models', 'U-Net', 'VAEs', 'HPC / A100'],
  },
  {
    role: 'Machine Learning Intern',
    org: 'dabbL',
    logo: DabblLogo,
    location: 'San Jose, CA',
    dates: 'Sept 2023 – Dec 2024',
    bullets: [
      'Developed a real-time RAG recommendation system with ChromaDB, PGVector, and Llama 3.',
      'Designed a voice-based essay-review chat agent using OpenAI Whisper and gTTS.',
      'Engineered a FastAPI/PostgreSQL backend on AWS EC2 automating daily ingestion of 30+ college-admission news items.',
      'Set up CI/CD and automated testing for ML deployments with GitHub Actions and Pytest.',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'AWS EC2', 'RAG', 'GitHub Actions'],
  },
];

export default experience;
