import type { ResearchPost } from './fleet-data';

const sources = {
  iso: { name: 'ISO 18295-1 Customer Contact Centres', url: 'https://www.iso.org/standard/73338.html' },
  nist: { name: 'NIST Cybersecurity Framework 2.0', url: 'https://www.nist.gov/cyberframework' },
  privacy: { name: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework' },
  identity: { name: 'NIST Digital Identity Guidelines', url: 'https://pages.nist.gov/800-63-3/' },
  cfpb: { name: 'CFPB Consumer Response', url: 'https://www.consumerfinance.gov/complaint/' },
  fcc: { name: 'FCC Consumer Guide to Telemarketing and Robocalls', url: 'https://www.fcc.gov/general/telemarketing-and-robocalls' },
} as const;

export const august23ResearchBatch: readonly ResearchPost[] = [];
