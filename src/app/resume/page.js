import { Download } from 'lucide-react';
import { Button, Container, NewTabLink } from '@/components/ui';
import { profile } from '@/data/portfolio';

export const metadata = {
  title: 'Résumé',
  description: 'View and download the résumé of Kalpesh Vala.',
  alternates: { canonical: '/resume' },
};

export default function ResumePage() {
  return (
    <Container as="main" className="inner-page" id="main" tabIndex={-1}>
      <header className="page-intro">
        <h1>Résumé</h1>
        <div className="actions">
          <Button href={profile.resume} download="Kalpesh_Vala_Resume.pdf">
            <Download aria-hidden="true" size={17} /> Download PDF
          </Button>
          <Button href={profile.resume} variant="secondary">Open PDF</Button>
        </div>
      </header>
      <object className="resume-preview" data={profile.resume} type="application/pdf" aria-label="Kalpesh Vala’s résumé PDF">
        <p>Preview unavailable on this device. <NewTabLink href={profile.resume}>Open the résumé PDF</NewTabLink>.</p>
      </object>
    </Container>
  );
}
