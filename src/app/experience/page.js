import Experience from '@/components/Experience';
import { Container } from '@/components/ui';

export const metadata = {
  title: 'Experience',
  description: 'Kalpesh Vala’s professional experience at MAQ Software and The Special Character.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <Container as="main" className="inner-page" id="main" tabIndex={-1}>
      <header className="page-intro"><h1>Experience</h1></header>
      <Experience heading="h2" />
    </Container>
  );
}
