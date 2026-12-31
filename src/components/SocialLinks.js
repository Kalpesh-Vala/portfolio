import { SiteLink } from './ui';
import { Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function SocialLinks() {
  return (
    <ul className="social-links" role="list">
      <li><SiteLink href={profile.github}><Github size={16} aria-hidden="true" />GitHub</SiteLink></li>
      <li><SiteLink href={profile.linkedin}><Linkedin size={16} aria-hidden="true" />LinkedIn</SiteLink></li>
    </ul>
  );
}
