import { Award, ShieldCheck, Users } from 'lucide-react';
export const AUDIENCE = ['MBBS / BDS Doctors', 'AYUSH Doctors', 'Beginners entering aesthetic practice'];
export const WHATSAPP_NUMBER = '919953931000';
export const whatsappLink = (e) => {
  const r = `https://wa.me/${WHATSAPP_NUMBER}`;
  return e ? `${r}?text=${encodeURIComponent(e)}` : r;
};
export const viewportOnce = {
  once: true,
  margin: '0px 0px -10% 0px',
  amount: 0.2,
};
export const HIGHLIGHTS = [
  {
    icon: <ShieldCheck size={18} />,
    label: 'Trusted brand presentation',
  },
  {
    icon: <Users size={18} />,
    label: 'Designed for visitor confidence',
  },
  {
    icon: <Award size={18} />,
    label: 'Premium maroon visual system',
  },
];
