import { ContactConfig, ContactMethod } from '../models/portfolio.models';

/**
 * Everything in this file becomes PUBLIC when the site is published.
 * Leave a value as null to hide its button or link.
 */
export const CONTACT: ContactConfig = {
  linkedin: 'https://www.linkedin.com/in/shivani-konde-b390b9214',
  email: 'shivanikonde6@gmail.com',
  github: 'https://github.com/Shivani11022000',
  resumeFile: 'Shivani_Sanjay_Konde_Resume.pdf', // In /public. This PDF includes the phone number
  phone: null, // Kept in private/personal-details.md until you approve publishing it
  showPhone: false,
};

const withoutProtocol = (url: string) => url.replace(/^https:\/\/(www\.)?/, '');

/** Only what is configured above. Email comes first when available, otherwise LinkedIn. */
export const CONTACT_METHODS: ContactMethod[] = [
  ...(CONTACT.email
    ? [{ label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: 'mail', external: false } as const]
    : []),
  { label: 'LinkedIn', value: withoutProtocol(CONTACT.linkedin), href: CONTACT.linkedin, icon: 'linkedin', external: true },
  ...(CONTACT.github
    ? [{ label: 'GitHub', value: withoutProtocol(CONTACT.github), href: CONTACT.github, icon: 'github', external: true } as const]
    : []),
  ...(CONTACT.showPhone && CONTACT.phone
    ? [{ label: 'Phone', value: CONTACT.phone.display, href: CONTACT.phone.href, icon: 'phone', external: false } as const]
    : []),
];

/** Shown on the homepage and in the footer. */
export const SOCIAL_LINKS = CONTACT_METHODS.filter((method) => method.label !== 'Phone');
