import { ChatBanner } from '@/components/public/contact/ChatBanner.jsx';
import { ContactDetails } from '@/components/public/contact/ContactDetails.jsx';
import { InquiryForm } from '@/components/public/contact/InquiryForm.jsx';
import { Reach } from '@/components/public/contact/Reach.jsx';
export const ContactPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <ContactDetails />
    <Reach />
    <InquiryForm />
    <ChatBanner />
  </div>
);
