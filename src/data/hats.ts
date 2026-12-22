import type { HatId, HatProfile } from '../types/portfolio';

export const HAT_ORDER: HatId[] = ['red', 'blue'];

export const HAT_PROFILES: Record<HatId, HatProfile> = {
  red: {
    id: 'red',
    name: 'Red Hat',
    shortName: 'Red',
    tagline: 'Offensive Security · Pentesting · CTFs',
    description:
      'Think like an adversary to harden systems first. Prioritizes ethical hacking, exploit labs, API hacking, attack simulations, and offensive security research.',
    accent: '#E50914',
    accentHover: '#FF1F2A',
    accentSoft: 'rgba(229, 9, 20, 0.24)',
    accentGlow: 'rgba(229, 9, 20, 0.45)',
    accentInk: '#FFFFFF',
    badgeText: 'ETHICAL HACKER',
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
      'api',
      'api-hacking',
      'offensive',
      'ethical',
      'javascript',
      'quantum',
      'crypto',
    ],
    focusAreas: ['Ethical Hacking', 'API Security Testing', 'Attack Simulation', 'CTF Labs'],
  },
  blue: {
    id: 'blue',
    name: 'Blue Hat',
    shortName: 'Blue',
    tagline: 'SOC · Defense · Monitoring · Incident Response',
    description:
      'Monitor, detect, and respond at speed. Prioritizes firewalls, WAF architectures, critical infrastructure defense, email protection, and cloud security.',
    accent: '#2F80ED',
    accentHover: '#4B94F5',
    accentSoft: 'rgba(47, 128, 237, 0.24)',
    accentGlow: 'rgba(47, 128, 237, 0.45)',
    accentInk: '#FFFFFF',
    badgeText: 'SOC ANALYST',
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
      'privacy',
      'safety',
      'database',
      'cloud',
    ],
    focusAreas: ['SOC & Monitoring', 'WAF & Virtual Patching', 'Email Security', 'Cloud Defense'],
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
