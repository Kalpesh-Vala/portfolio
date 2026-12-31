import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ProjectLinks } from '@/components/Projects';
import { Container, Technologies, NewTabLink } from '@/components/ui';
import { projects } from '@/data/projects';

const detailedProjects = projects.filter(project => project.sections);

export function generateStaticParams() {
  return detailedProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = detailedProjects.find(item => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = detailedProjects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <Container as="main" className="inner-page" id="main" tabIndex={-1}>
      <article className="case-study">
        <NewTabLink href="/projects" className="action-link back-link"><ArrowLeft aria-hidden="true" size={16} /> All projects</NewTabLink>
        <header className="page-intro">
          <p className="project-category">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <Technologies items={project.technologies} />
          <ProjectLinks project={project} />
        </header>
        {project.sections.map(section => (
          <section key={section.title} className="case-section">
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </article>
    </Container>
  );
}
