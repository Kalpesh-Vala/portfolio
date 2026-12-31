import { NewTabLink } from './ui';
import { Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function SocialLinks() {
  return (
    <ul className="social-links" role="list">
      <li><NewTabLink href={profile.github}><Github size={16} aria-hidden="true" />GitHub</NewTabLink></li>
      <li><NewTabLink href={profile.linkedin}><Linkedin size={16} aria-hidden="true" />LinkedIn</NewTabLink></li>
    </ul>
  );
}
