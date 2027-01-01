import Image from 'next/image';
import { ArrowDown, FileText } from 'lucide-react';
import { profile } from '@/data/portfolio';
import SocialLinks from './SocialLinks';
import { Button, SiteLink } from './ui';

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
          <SiteLink className="action-link" href="#projects">View Projects <ArrowDown aria-hidden="true" size={16} /></SiteLink>
        </div>
        <SocialLinks />
      </div>
      <div className="portrait-frame">
        <Image
          className="portrait"
          src="/images/portrait.png"
          draggable={false}
          alt="Kalpesh Vala"
          width={240}
          height={280}
          sizes="(max-width: 599px) 124px, clamp(195px, 20vw, 240px)"
          priority
        />
      </div>
    </section>
  );
}
