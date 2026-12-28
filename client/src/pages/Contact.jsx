import { ChatBanner } from '@/components/contact/ChatBanner.jsx';
import { ContactDetails } from '@/components/contact/ContactDetails.jsx';
import { InquiryForm } from '@/components/contact/InquiryForm.jsx';
import { Reach } from '@/components/contact/Reach.jsx';
export const ContactPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <ContactDetails />
    <Reach />
    <InquiryForm />
    <ChatBanner />
  </div>
);
