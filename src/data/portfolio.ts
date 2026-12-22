import type {
  CertificateItem,
  ExperienceItem,
  HackathonAward,
  HatId,
  SkillItem,
} from '../types/portfolio';

export const PROFILE_INFO = {
  name: 'Praveen S',
  handle: 'callerboom',
  college: 'Paavai Engineering College (Autonomous)',
  location: 'Namakkal, Tamil Nadu, India',
  hometown: 'Krishnagiri, Tamil Nadu',
  degree: 'B.E. Cyber Security — Final Year (Expected 2027)',
  cgpa: '7.3',
  hsc: {
    title: 'Higher Secondary Certificate (HSC)',
    school: 'St. Kanakadasa Matric Hr. Sec. School, Ammeri',
    date: 'Mar 2023',
    score: '416 / 600',
  },
  activities: ['NSS Volunteer — Paavai Engineering College'],
  githubUrl: 'https://github.com/callerboom',
  githubApiUrl: 'https://api.github.com/users/callerboom/repos?per_page=100&sort=updated',
  linkedinUrl: 'https://www.linkedin.com/in/praveen-s-6128922b0',
  resumePath: './Praveen_S_Resume.pdf',
  avatarPath: './profile.jpg',
  heroEmblems: {
    red: './hats/ethical-hacker.png',
    blue: './hats/soc-analyst.png',
  },
  email: 'praavensubramani@gmail.com',
  emailIsPlaceholder: false,
  taglines: [
    'Cyber Security Enthusiast',
    'Ethical Hacker',
    'Python Developer',
    'API & AppSec Explorer',
  ],
  bio: "I'm a final-year Cyber Security student at Paavai Engineering College, Namakkal. I enjoy building practical, privacy-first security tools — from post-quantum communication suites and virtual-patching firewalls to local-first email protection — while sharpening my offensive and defensive fundamentals through national hackathons and hands-on certifications.",
  lookingFor:
    'Actively seeking Cyber Security internships, Junior SOC / AppSec / VAPT roles, and collaborative security research opportunities.',
};

/**
 * Excluded GitHub repositories (case-insensitive exact match).
 * "praveen_git" is excluded as requested; all other public repos are shown.
 */
export const EXCLUDED_REPOS = ['praveen_git', 'praveen_portfolio'];

/**
 * Manual override map for GitHub repositories.
 * Descriptions below are derived strictly from each repository's actual README/contents.
 * Add entries here anytime to customize display titles, descriptions, or hat tags.
 */
export interface RepoOverride {
  displayName?: string;
  description?: string;
  hats?: HatId[];
  highlights?: string[];
}

export const REPO_OVERRIDES: Record<string, RepoOverride> = {
  mail_guard: {
    displayName: 'MailGuard',
    description:
      'Local-first Gmail automation and email security platform (FastAPI, React & Windows desktop) featuring phishing scoring, AES-256-GCM encrypted OAuth tokens, read-only defaults, and full audit logs.',
    hats: ['blue', 'red'],
    highlights: ['Local-First SQLite', 'AES-256-GCM', 'Phishing Scoring', 'Audit Logs'],
  },
  'post-quant-communication': {
    displayName: 'QUANT — Post-Quantum Comm',
    description:
      'Quantum-resistant secure communication suite (chat, encrypted mail, file vault & cyber-attack simulation lab) powered by NIST Post-Quantum Cryptography (FIPS 203/204/205) via liboqs.',
    hats: ['red', 'blue'],
    highlights: ['NIST PQC', 'liboqs', 'Socket.IO E2EE', 'Attack Lab'],
  },
  firewall: {
    displayName: 'PatchShield WAF Gateway',
    description:
      'AI-assisted Web Application Firewall and virtual patching gateway built with FastAPI and React.',
    hats: ['blue', 'red'],
    highlights: ['Virtual Patching', 'FastAPI + React', 'Request Inspection', 'Web Security'],
  },
  hacknex: {
    displayName: 'HackNex 2026 Build',
    description:
      'Collaborative Python repository built during HackNex 2026, the 24-hour national hackathon at Karunya Institute of Technology and Sciences.',
    hats: ['red', 'blue'],
    highlights: ['24h Hackathon', 'Team Project', 'Edge Prototype'],
  },
};

export const HACKATHONS_AWARDS: HackathonAward[] = [
  {
    id: 'techfinix-26',
    title: "Techfinix'26 — Paavai Innovation Contest",
    organizer: 'Paavai Engineering College (Autonomous), Namakkal',
    date: '10–11 Sep 2026',
    badge: 'II Prize Winner',
    eventType: 'National Level Technical Symposium',
    description:
      'Secured Second Prize in the Paavai Innovation Contest 2026 under the Cyber Security department, presenting practical security innovation before academic and industry evaluators.',
    hats: ['red', 'blue'],
    galleryImages: [
      {
        src: './gallery/techfinix-stage.jpg',
        caption: "On Stage — Techfinix'26 Award Ceremony",
        alt: "Praveen S receiving the Techfinix'26 award on stage with faculty and dignitaries at Paavai Engineering College",
      },
      {
        src: './gallery/techfinix-prize.jpg',
        caption: "Techfinix'26 — II Prize Certificate & Award",
        alt: "Praveen S holding the Techfinix'26 Second Prize certificate and cash award at Paavai Engineering College",
      },
      {
        src: './gallery/techfinix-cert.jpg',
        caption: "Techfinix'26 — Official II Prize Certificate",
        alt: "Official certificate for winning II Prize in Paavai Innovation Contest 2026 during Techfinix'26",
      },
    ],
  },
  {
    id: 'hacxlerate-2026',
    title: 'HacXLerate 2026',
    organizer: 'byteXL',
    date: '2026',
    badge: 'Round 2 Qualified',
    eventType: 'National-Level Hackathon',
    team: 'Code-Sentinels',
    problemStatement: 'AI-Powered Personal Health Copilot',
    description:
      'Qualified and competed in Round 2 of the byteXL national hackathon as part of team Code-Sentinels, engineering solutions around an AI-Powered Personal Health Copilot problem statement.',
    hats: ['blue', 'red'],
    galleryImages: [
      {
        src: './gallery/hacxlerate-2026.jpg',
        caption: 'HacXLerate 2026 — Round 2 Qualified Certificate',
        alt: 'HacXLerate 2026 certificate of achievement awarded to Praveen S (team Code-Sentinels)',
      },
    ],
  },
  {
    id: 'hacknex-2026',
    title: 'HackNex 2026',
    organizer: 'Karunya Institute of Technology and Sciences',
    date: '8–9 Oct 2026',
    badge: '24-Hour Finalist Sprint',
    eventType: '24-Hour National Hackathon',
    description:
      'Built and demonstrated a collaborative prototype during an intensive 24-hour national hackathon hosted by the Division of Computer Science and Engineering (powered by Google Cloud, Microsoft, SUSE & Cisco).',
    hats: ['red', 'blue'],
    galleryImages: [
      {
        src: './gallery/hacknex-2026.jpg',
        caption: 'HackNex 2026 — Certificate of Appreciation',
        alt: 'HackNex 2026 24-Hour National Hackathon certificate from Karunya Institute of Technology and Sciences',
      },
    ],
  },
  {
    id: 'hacknext-25',
    title: "HackNext'25",
    organizer: 'SNS College of Technology, Coimbatore',
    date: '23–24 Oct 2025',
    badge: '30-Hour Build',
    eventType: '30-Hour National Hackathon',
    description:
      'Completed a 30-hour national-level hackathon sprint organized by the Department of Computer Science and Engineering, collaborating rapidly from concept to working demo.',
    hats: ['red'],
    galleryImages: [
      {
        src: './gallery/hacknext-25.jpg',
        caption: "HackNext'25 — Certificate of Appreciation",
        alt: "HackNext'25 30-Hour National Hackathon certificate from SNS College of Technology",
      },
    ],
  },
  {
    id: 'fusionx-1',
    title: 'FusionX 1.0',
    organizer: 'Paavai Engineering College (IT & Growing Coders Club)',
    date: "Programmer's Day",
    badge: '24-Hour Sprint',
    eventType: '24-Hour National Hackathon',
    description:
      "Participated in the 24-hour national-level hackathon held on the occasion of Programmer's Day, demonstrating rapid prototyping, teamwork, and problem-solving.",
    hats: ['blue'],
    galleryImages: [
      {
        src: './gallery/fusionx-1.jpg',
        caption: 'FusionX 1.0 — Certificate of Appreciation',
        alt: 'FusionX 1.0 24-Hour National Level Hackathon certificate from Paavai Engineering College',
      },
    ],
  },
  {
    id: 'code-galatta-2026',
    title: 'Code Galatta — Number Logic Champion',
    organizer: 'COGTIS Technologies Pvt Ltd',
    date: '03 Nov 2026',
    badge: 'Champion',
    eventType: 'Logic & Problem-Solving Challenge',
    credentialId: '015382',
    verifyUrl: 'https://www.codegalatta.com/certificate',
    description:
      'Earned the Number Logic Champion challenge completion certificate for analytical problem solving and algorithmic reasoning.',
    hats: ['red', 'blue'],
    galleryImages: [
      {
        src: './gallery/code-galatta.jpg',
        caption: 'Code Galatta — Number Logic Champion Certificate',
        alt: 'Code Galatta Number Logic Champion certificate issued to Praveen S',
      },
    ],
  },
  {
    id: 'nciicait-2k26',
    title: 'Paper Presentation — “Smart Security Assistant”',
    organizer: 'Selvam College of Technology (Autonomous), Namakkal',
    date: '28 Mar 2026',
    badge: 'Paper Presentation',
    eventType: 'National Conference (NCIICAIT 2K26)',
    description:
      'Participated and presented a research paper entitled “Smart Security Assistant” at the National Conference on Innovations in Information, Computing, and Artificial Intelligence Technology (NCIICAIT 2K26), organized by the Departments of AI&DS, CSE & IT.',
    hats: ['blue', 'red'],
    galleryImages: [
      {
        src: './gallery/nciicait-2k26.jpg',
        caption: 'NCIICAIT 2K26 — Paper Presentation Certificate',
        alt: 'NCIICAIT 2K26 certificate from Selvam College of Technology for presenting Smart Security Assistant',
      },
    ],
  },
];

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'red-team-leaders-offensive-agent-ai',
    title: 'Offensive Agent AI Course',
    issuer: 'Red Team Leaders',
    date: '24 Aug 2026',
    credentialId: '4cfa2ab27b85bdc8',
    verifyUrl: 'https://courses.redteamleaders.com/completion/4cfa2ab27b85bdc8',
    imagePath: './certs/red-team-leaders-offensive-agent-ai.jpg',
    kind: 'certificate',
    hats: ['red'],
    summary: 'Completed offensive AI and agent-assisted red-team concepts training by Red Team Leaders (Founder & Instructor: Joas A Santos).',
    accentTone: '#E50914',
  },
  {
    id: 'linkedin-web-security',
    title: 'Programming Foundations: Web Security (2019)',
    issuer: 'LinkedIn Learning',
    date: '01 Jul 2026',
    credentialId: 'b69713578721be6b524506058018b61f61d16f56e7763043f97ba8fea80da767',
    imagePath: './certs/linkedin-web-security.jpg',
    kind: 'certificate',
    hats: ['red', 'blue'],
    summary: '2h 17m course covering Web Application Security fundamentals, common web risks, and secure coding practices.',
    accentTone: '#0A66C2',
  },
  {
    id: 'guvi-advanced-cyber',
    title: 'Advanced Cyber Security and Ethical Hacking — Security Expert Training',
    issuer: 'GUVI × HCL',
    date: '24 Aug 2026',
    credentialId: '81Ph2535sl4u9TL77J',
    verifyUrl: 'https://www.guvi.in/certificate?id=81Ph2535sl4u9TL77J',
    imagePath: './certs/guvi-advanced-cyber-security.jpg',
    kind: 'certificate',
    hats: ['red', 'blue'],
    summary: 'Comprehensive security expert training covering ethical hacking methodology, vulnerability assessment, and defense fundamentals.',
    accentTone: '#0DBA4B',
  },
  {
    id: 'cisco-ethical-hacker',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    date: '27 Jan 2026',
    imagePath: './certs/cisco-ethical-hacker.jpg',
    kind: 'certificate',
    hats: ['red'],
    summary: 'Hands-on offensive security lifecycle covering scoping, reconnaissance, scanning, exploitation, reporting, and remediation.',
    accentTone: '#049FD9',
  },
  {
    id: 'capij-api-hacking',
    title: 'CAPIJ — Certified API Hacking Junior',
    issuer: 'CAPIJ',
    date: '25 Aug 2026',
    credentialId: 'Xg8Ta42p',
    imagePath: './certs/capij-api-hacking.jpg',
    kind: 'certificate',
    hats: ['red'],
    summary: 'Practical API security testing focused on discovering, analyzing, and responsibly reporting modern REST API vulnerabilities.',
    accentTone: '#E50914',
  },
  {
    id: 'opswat-icip',
    title: 'Introduction to Critical Infrastructure Protection (ICIP)',
    issuer: 'OPSWAT Academy',
    date: '26 Aug 2026',
    expires: '26 Aug 2027',
    credentialId: 'Rrol7wlM3Q',
    verifyUrl: 'https://learn.opswatacademy.com/certificate/Rrol7wlM3Q',
    imagePath: './certs/opswat-icip.jpg',
    kind: 'certificate',
    hats: ['blue'],
    summary: 'Foundations of OT/IT critical infrastructure protection, cyber resilience, and operational security (0.50 CPE credits).',
    accentTone: '#4C1D95',
  },
  {
    id: 'google-cloud-cyber',
    title: 'Google Cloud Cybersecurity Certificate',
    issuer: 'Google Cloud',
    date: 'Jul 2026',
    imagePath: './certs/google-cloud-cybersecurity.jpg',
    kind: 'badge',
    hats: ['blue'],
    summary: 'Cloud security principles, IAM governance, threat detection, and defensive engineering patterns on Google Cloud.',
    accentTone: '#4285F4',
  },
  {
    id: 'linux-lfs184',
    title: 'Introduction to JavaScript Security (LFS184)',
    issuer: 'The Linux Foundation',
    date: 'LFS184',
    imagePath: './certs/linux-foundation-lfs184.jpg',
    kind: 'badge',
    hats: ['red', 'blue'],
    summary: 'Secure coding practices for JavaScript web applications, mitigating XSS, injection, dependency risks, and client-side flaws.',
    accentTone: '#0071BC',
  },
  {
    id: 'guvi-databases-python',
    title: 'Mastering Databases with Python',
    issuer: 'GUVI × HCL',
    date: '25 Aug 2026',
    credentialId: '2d2s68lh761677J2Zo',
    verifyUrl: 'https://www.guvi.in/certificate?id=2d2s68lh761677J2Zo',
    imagePath: './certs/guvi-databases-python.jpg',
    kind: 'certificate',
    hats: ['blue'],
    summary: 'Connecting, querying, structuring, and managing relational and application databases securely with Python.',
    accentTone: '#0DBA4B',
  },
  {
    id: 'guvi-python-zero',
    title: 'Python Programming Zero to Hero',
    issuer: 'GUVI × HCL',
    date: '25 Aug 2026',
    credentialId: 'N86q67r721Uv877193',
    verifyUrl: 'https://www.guvi.in/certificate?id=N86q67r721Uv877193',
    imagePath: './certs/guvi-python-zero-to-hero.jpg',
    kind: 'certificate',
    hats: ['red', 'blue'],
    summary: 'Complete Python bootcamp spanning core syntax, data structures, automation scripting, and modular application design.',
    accentTone: '#3776AB',
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Verified Badge',
    imagePath: './certs/cisco-intro-cybersecurity.jpg',
    kind: 'badge',
    hats: ['blue'],
    summary: 'Core cybersecurity concepts, threat landscapes, network protection basics, and personal digital safety.',
    accentTone: '#53B74B',
  },
  {
    id: 'google-cloud-ml-apis',
    title: 'Prepare Data for ML APIs on Google Cloud',
    issuer: 'Google Cloud (Smart Analytics)',
    date: 'Skill Badge',
    imagePath: './certs/google-cloud-ml-apis.jpg',
    kind: 'badge',
    hats: ['blue'],
    summary: 'Introductory Google Cloud skill badge focused on preparing clean datasets and integrating cloud ML APIs.',
    accentTone: '#FBBC04',
  },
  {
    id: 'simplilearn-intro-cyber',
    title: 'Introduction to Cyber Security',
    issuer: 'Simplilearn SkillUP',
    date: '26 Jun 2026',
    credentialId: '10397506',
    imagePath: './certs/simplilearn-intro-cyber.jpg',
    kind: 'certificate',
    hats: ['blue'],
    summary: 'Essential defensive concepts covering CIA triad, common cyber threats, security governance, and risk mitigation.',
    accentTone: '#0073B1',
  },
  {
    id: '101-blockchains',
    title: 'Blockchain Fundamentals',
    issuer: '101 Blockchains',
    date: '12 Jun 2026',
    expires: '12 Jun 2027',
    credentialId: 'xnr1tq9cuI',
    imagePath: './certs/101-blockchains-fundamentals.jpg',
    kind: 'certificate',
    hats: ['blue', 'red'],
    summary: 'Foundations of distributed ledgers, consensus mechanisms, cryptographic hashing, and blockchain security concepts.',
    accentTone: '#7FA62B',
  },
  {
    id: 'skillcourse-power-bi',
    title: '30 Days Power BI Micro Course',
    issuer: 'SkillCourse',
    date: '29 Aug 2026',
    credentialId: 'SC-WJ7D3RW7PC',
    verifyUrl: 'https://www.skillcourse.in',
    imagePath: './certs/skillcourse-power-bi.jpg',
    kind: 'certificate',
    hats: ['blue'],
    summary: 'Interactive data modeling, KPI dashboards, and analytics reporting for turning security and business telemetry into insights.',
    accentTone: '#F2C811',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'eduphoenix-intern',
    role: 'Cyber Security Intern',
    organization: 'Eduphoenix Solutions',
    via: 'AICTE & MSME Approved Internship',
    date: '03 Jan 2026 – 03 Feb 2026',
    credentialId: 'USN: 622123111075',
    certificateImage: './gallery/eduphoenix-internship.jpg',
    description:
      'Completed a hands-on Cyber Security internship at Eduphoenix Private Limited (certified by Director Garvit Garg). Recognised as punctual, hardworking, and inquisitive during the program.',
    hats: ['red', 'blue'],
  },
  {
    id: 'blackcoffer-ambassador',
    role: 'Campus Ambassador',
    organization: 'Blackcoffer',
    via: 'Internshala',
    date: 'Jan 2024 (Certified 04 Jan 2024)',
    credentialId: '6fhcxb8h3q6',
    verifyUrl: 'https://internshala.com/verify_certificate',
    certificateImage: './gallery/blackcoffer-ambassador.jpg',
    description:
      'Selected through Internshala as Campus Ambassador representing Blackcoffer at Paavai Engineering College Autonomous — driving student outreach, community engagement, and peer communication for analytics and technology programs.',
    hats: ['blue', 'red'],
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'Ethical Hacking', category: 'Offensive', level: 82, hat: 'red', note: 'Scoping, recon, vulnerability labs & reporting' },
  { name: 'Vulnerability Assessment', category: 'Offensive', level: 80, hat: 'red', note: 'Pentesting fundamentals, Nmap & testing workflows' },
  { name: 'API Security', category: 'Offensive / AppSec', level: 78, hat: 'red', note: 'CAPIJ certified REST API testing fundamentals' },
  { name: 'Web (JavaScript)', category: 'AppSec', level: 74, hat: 'red', note: 'LFS184 JS security, React UI & client-side hygiene' },
  { name: 'Python & Pytest', category: 'Engineering', level: 86, hat: 'red', note: 'Security tooling, FastAPI backends & automated testing' },
  { name: 'Wireshark & Packet Analysis', category: 'Network / SOC', level: 82, hat: 'blue', note: 'Encrypted traffic & data-in-transit security testing' },
  { name: 'Cyber Security', category: 'Defense', level: 85, hat: 'blue', note: 'Network security, hardening & critical infrastructure' },
  { name: 'Linux & Nmap', category: 'Operations', level: 80, hat: 'blue', note: 'CLI administration, scanning & lab environments' },
  { name: 'Google Cloud Security', category: 'Cloud Defense', level: 72, hat: 'blue', note: 'Google Cloud Cybersecurity & ML API skill badges' },
  { name: 'Databases & Power BI', category: 'Data & Telemetry', level: 74, hat: 'blue', note: 'SQLite, Python DB integration & KPI dashboards' },
];
