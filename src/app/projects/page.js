import Projects from '@/components/Projects';
import { Container } from '@/components/ui';
import { projects } from '@/data/projects';

export const metadata = {
  title: 'Project Archive',
  description: 'Backend, distributed systems, data engineering and full-stack projects by Kalpesh Vala.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <Container as="main" className="inner-page" id="main" tabIndex={-1}>
      <header className="page-intro">
        <h1>Project Archive</h1>
        <p className="reading-width">Projects in distributed systems, backend engineering, machine learning and full-stack development.</p>
      </header>
      <Projects projects={projects} heading="h2" />
    </Container>
  );
}
