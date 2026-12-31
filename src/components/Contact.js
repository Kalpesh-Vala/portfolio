import { NewTabLink } from './ui';
import { profile } from '@/data/portfolio';
import { contactConfigured } from '@/lib/contact';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';

export default function Contact() {
  const emailLink = `mailto:${profile.email}`;

  return (
    <div className="contact">
      <p>For engineering opportunities or questions about my work, email me at <NewTabLink className="contact-email" href={emailLink}>{profile.email}</NewTabLink>.</p>
      <SocialLinks />
      {contactConfigured() && (
        <details>
          <summary>Send a message</summary>
          <ContactForm emailLink={emailLink} />
        </details>
      )}
    </div>
  );
}
