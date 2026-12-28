import { siteText, withExtras } from '@/context/content.js';
export const PROGRAMMES = withExtras(siteText('data/programmes', 'PROGRAMMES'), [{ badgeTone: 'dark' }, { badgeTone: 'gold' }, { badgeTone: 'dark' }]);
export const findProgramme = (e) => PROGRAMMES.find((item) => item.id === e);
export const otherProgrammes = (e) => PROGRAMMES.filter((item) => item.id !== e);
export const PROGRAMME_PERKS = withExtras(siteText('data/programmes', 'PROGRAMME_PERKS'), [{ icon: 'shield' }, { icon: 'users' }, { icon: 'rupee' }, { icon: 'campus' }]);
export const PROGRAMME_REASONS = siteText('data/programmes', 'PROGRAMME_REASONS');
export const PROGRAMME_AUDIENCE = withExtras(siteText('data/programmes', 'PROGRAMME_AUDIENCE'), [{ icon: 'stethoscope' }, { icon: 'tooth' }, { icon: 'nurse' }, { icon: 'kit' }]);
export const CONTACT = siteText('data/programmes', 'CONTACT');
export const PROGRAMME_SECTIONS = siteText('data/programmes', 'PROGRAMME_SECTIONS');
