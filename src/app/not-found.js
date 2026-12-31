import { Button, Container } from '@/components/ui';

export default function NotFound() {
  return (
    <Container as="main" className="inner-page" id="main" tabIndex={-1}>
      <header className="page-intro">
        <h1>Page not found</h1>
        <p>The page you requested may have moved.</p>
        <div className="actions"><Button href="/">Back to homepage</Button></div>
      </header>
    </Container>
  );
}
