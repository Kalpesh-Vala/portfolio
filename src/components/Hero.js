import Image from 'next/image';
import { ArrowDown, FileText } from 'lucide-react';
import { profile } from '@/data/portfolio';
import SocialLinks from './SocialLinks';
import { Button, NewTabLink } from './ui';

export default function Hero() {
  const [firstName, ...surname] = profile.name.split(" ");
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">{firstName} <em>{surname.join(' ')}</em></h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-description">{profile.description}</p>
        <div className="actions">
          <Button href="/resume"><FileText size={17} aria-hidden="true" />View Résumé</Button>
          <NewTabLink className="action-link" href="#projects">View Projects <ArrowDown aria-hidden="true" size={16} /></NewTabLink>
        </div>
        <SocialLinks />
      </div>
      <div className="portrait-frame">
        <Image
          className="portrait"
          src="/images/profile.jpg"
          alt="Kalpesh Vala"
          width={240}
          height={280}
          sizes="(max-width: 599px) 124px, 240px"
          priority
        />
      </div>
    </section>
  );
}
