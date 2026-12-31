import { profile } from '@/data/portfolio';
import SocialLinks from './SocialLinks';
import { Container } from './ui';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <SocialLinks />
      </Container>
    </footer>
  );
}
