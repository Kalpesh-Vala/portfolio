import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Technologies, NewTabLink } from './ui';

export function ProjectLinks({ project, showDetails = false }) {
  return (
    <div className="project-links">
      {showDetails && project.sections && (
        <NewTabLink className="action-link" href={`/projects/${project.slug}`} aria-label={`Details for ${project.title}`}>
          Details <ArrowRight aria-hidden="true" size={15} />
        </NewTabLink>
      )}
      <NewTabLink className="action-link" href={project.github} aria-label={`${project.title} on GitHub`}>
        GitHub <ArrowUpRight aria-hidden="true" size={15} />
      </NewTabLink>
      {project.demo && (
        <NewTabLink className="action-link" href={project.demo} aria-label={`${project.demoLabel} for ${project.title}`}>
          {project.demoLabel} <ArrowUpRight aria-hidden="true" size={15} />
        </NewTabLink>
      )}
    </div>
  );
}

function ProjectCard({ project, heading: Heading }) {
  return (
    <article className="project-card">
      <p className="project-category">{project.category}</p>
      <Heading>{project.title}</Heading>
      <p className="reading-width">{project.description}</p>
      <Technologies items={project.technologies} />
      <ProjectLinks project={project} showDetails />
    </article>
  );
}

export default function Projects({ projects, heading = 'h3' }) {
  return (
    <div className="project-grid">
      {projects.map(project => <ProjectCard key={project.slug} project={project} heading={heading} />)}
    </div>
  );
}
