export const NAV_LINKS = [
  { href: '#about', labelKey: 'nav.about' },
  { href: '#programs', labelKey: 'nav.programs' },
  { href: '#schedule', labelKey: 'nav.schedule' },
  { href: '#trainers', labelKey: 'nav.trainers' },
  { href: '#gallery', labelKey: 'nav.gallery' },
  { href: '#location', labelKey: 'nav.location' },
  { href: '#contact', labelKey: 'nav.contact' },
] as const;

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://instagram.com/powgym', icon: 'instagram' },
  { name: 'Twitter', url: 'https://twitter.com/powgym', icon: 'twitter' },
  { name: 'YouTube', url: 'https://youtube.com/@powgym', icon: 'youtube' },
  { name: 'Facebook', url: 'https://facebook.com/powgym', icon: 'facebook' },
] as const;

export const STUDIO_COORDS = {
  lat: 39.8820,
  lng: 32.8597,
} as const;
