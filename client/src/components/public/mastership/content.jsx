import { Award, ShieldCheck, Users } from 'lucide-react';
import { siteText, withExtras } from '@/context/content.js';
export const AUDIENCE = siteText('mastership/content', 'AUDIENCE');
export const WHATSAPP_NUMBER = siteText('mastership/content', 'WHATSAPP_NUMBER');
export const whatsappLink = (e) => {
  const r = `https://wa.me/${WHATSAPP_NUMBER}`;
  return e ? `${r}?text=${encodeURIComponent(e)}` : r;
};
export const viewportOnce = {
  once: true,
  margin: '0px 0px -10% 0px',
  amount: 0.2,
};
export const HIGHLIGHTS = withExtras(siteText('mastership/content', 'HIGHLIGHTS'), [{ icon: <ShieldCheck size={18} /> }, { icon: <Users size={18} /> }, { icon: <Award size={18} /> }]);
