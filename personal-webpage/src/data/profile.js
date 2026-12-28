// Single source of truth for personal info. Update this (and the other
// files in src/data/) when the résumé changes; no component edits needed.
import headshot from '../Pics/headshot.webp';

const profile = {
  name: 'Neil Grover',
  tagline: ['Software Engineer', 'AI/ML', 'Backend', 'Full-Stack'],
  status: 'M.S. Computer Science, UC San Diego · Dec 2026',
  location: 'San Diego, CA',
  headshot,
  bio: [
    "I'm a software engineer who likes solving hard problems by pairing practical AI with solid engineering—building tools that are reliable enough to actually make people's day-to-day easier.",
    "Most recently I interned at IBM on alert routing over Kafka and Flink, spent a year and a half as an AI engineer at Zyra AI, and trained diffusion models on supercomputers at UC Santa Cruz's TACS Lab.",
    "I recently finished my M.S. in Computer Science at UC San Diego. My latest side project solves a Rubik's cube of any size.",
  ],
  links: {
    email: 'mailto:groverneil25@gmail.com',
    emailLabel: 'groverneil25@gmail.com',
    github: 'https://github.com/groverneil',
    linkedin: 'https://www.linkedin.com/in/groverneil',
    resume: `${import.meta.env.BASE_URL}Neil_Grover_Resume.pdf`,
  },
  lastUpdated: 'Dec 2026',
};

export default profile;
