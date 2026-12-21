import type { HatId, HatProfile } from '../types/portfolio';

export const HAT_ORDER: HatId[] = ['red', 'blue', 'grey', 'white'];

export const HAT_PROFILES: Record<HatId, HatProfile> = {
  red: {
    id: 'red',
    name: 'Red Hat',
    shortName: 'Red',
    tagline: 'Offensive Security · Pentesting · CTFs',
    description:
      'Think like an adversary to harden systems first. Prioritizes exploit labs, API hacking, attack simulations, and offensive security research.',
    accent: '#E50914',
    accentHover: '#FF1F2A',
    accentSoft: 'rgba(229, 9, 20, 0.24)',
    accentGlow: 'rgba(229, 9, 20, 0.45)',
    accentInk: '#FFFFFF',
    badgeText: 'RED TEAM',
    keywords: [
      'exploit',
      'attack',
      'pentest',
      'scanner',
      'ctf',
      'hack',
      'red',
      'bruteforce',
      'phish',
      'payload',
      'recon',
      'vuln',
      'owasp',
      'api-hacking',
      'offensive',
    ],
    focusAreas: ['Ethical Hacking', 'API Security Testing', 'Attack Simulation', 'CTF Labs'],
  },
  blue: {
    id: 'blue',
    name: 'Blue Hat',
    shortName: 'Blue',
    tagline: 'Defense · Monitoring · Incident Response',
    description:
      'Protect, detect, and respond at speed. Prioritizes firewalls, WAF architectures, critical infrastructure defense, email protection, and cloud security.',
    accent: '#2F80ED',
    accentHover: '#4B94F5',
    accentSoft: 'rgba(47, 128, 237, 0.24)',
    accentGlow: 'rgba(47, 128, 237, 0.45)',
    accentInk: '#FFFFFF',
    badgeText: 'BLUE TEAM',
    keywords: [
      'firewall',
      'waf',
      'guard',
      'shield',
      'detect',
      'monitor',
      'defense',
      'defence',
      'log',
      'audit',
      'soc',
      'siem',
      'protect',
      'patch',
      'incident',
      'infrastructure',
      'mail',
      'post-quant',
      'pqc',
    ],
    focusAreas: ['WAF & Virtual Patching', 'Email Security', 'Critical Infrastructure', 'Google Cloud Security'],
  },
  grey: {
    id: 'grey',
    name: 'Grey Hat',
    shortName: 'Grey',
    tagline: 'Research · API & Web App Security',
    description:
      'Bridge offense and defense through curiosity. Prioritizes cryptography research, full-stack security engineering, API architecture, and Python automation.',
    accent: '#9AA0A6',
    accentHover: '#B8BEC4',
    accentSoft: 'rgba(154, 160, 166, 0.24)',
    accentGlow: 'rgba(154, 160, 166, 0.42)',
    accentInk: '#0B0B0B',
    badgeText: 'RESEARCH',
    keywords: [
      'api',
      'research',
      'quantum',
      'crypto',
      'quant',
      'hacknex',
      'ml',
      'data',
      'python',
      'database',
      'javascript',
      'blockchain',
      'web',
      'analysis',
      'protocol',
      'benchmark',
    ],
    focusAreas: ['Post-Quantum Crypto', 'Web & JS Security', 'API Architecture', 'Python & Data'],
  },
  white: {
    id: 'white',
    name: 'White Hat',
    shortName: 'White',
    tagline: 'Ethics · Certifications · Awareness',
    description:
      'Build trust through responsible disclosure and fundamentals. Prioritizes verified credentials, privacy-first design, ethical standards, and community impact.',
    accent: '#F5F5F5',
    accentHover: '#FFFFFF',
    accentSoft: 'rgba(245, 245, 245, 0.2)',
    accentGlow: 'rgba(245, 245, 245, 0.35)',
    accentInk: '#0B0B0B',
    badgeText: 'ETHICAL',
    keywords: [
      'awareness',
      'education',
      'ethical',
      'guide',
      'privacy',
      'local-first',
      'safety',
      'audit',
      'tools',
      'learn',
      'copilot',
      'health',
      'intro',
      'fundamentals',
    ],
    focusAreas: ['Responsible Disclosure', 'Privacy-First Design', 'Verified Credentials', 'Security Awareness'],
  },
};

export function getHatList(): HatProfile[] {
  return HAT_ORDER.map((id) => HAT_PROFILES[id]);
}

export function applyHatTheme(hatId: HatId): void {
  const hat = HAT_PROFILES[hatId];
  const root = document.documentElement;
  root.style.setProperty('--accent', hat.accent);
  root.style.setProperty('--accent-hover', hat.accentHover);
  root.style.setProperty('--accent-soft', hat.accentSoft);
  root.style.setProperty('--accent-glow', hat.accentGlow);
  root.style.setProperty('--accent-ink', hat.accentInk);
  root.setAttribute('data-hat', hatId);
}
