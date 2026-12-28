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
    "I'm a full-stack engineer who just finished my M.S. in CS at UC San Diego, specializing in AI. Working across startups, big enterprise teams, and a research lab taught me how to switch gears fast: shipping product when there's no playbook, building for scale when reliability actually matters, and digging into the math when a problem needs more than a wrapper.",
    "Most of what I build tries to blend AI quietly into everyday software instead of bolting on another chatbot. Day to day, I live in AI-native tools like Claude Code, Cursor, Gemini, and LM Studio, and I spend plenty of my own time tinkering with local LLM setups to see how far I can push them.",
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
