import { experience } from '@/data/portfolio';
import { Technologies } from './ui';

function ExperienceItem({ job, heading: Heading }) {
  return (
    <li className="experience-item">
      <div className="item-header">
        <div>
          <Heading>{job.role}</Heading>
          <p className="company">{job.company}</p>
        </div>
        <p className="item-date">{job.dates}</p>
      </div>
      {job.progression && <p className="progression">{job.progression}</p>}
      <ul className="highlights">
        {job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
      </ul>
      <Technologies items={job.technologies} />
    </li>
  );
}

export default function Experience({ heading = 'h3' }) {
  return (
    <ol className="experience-list" role="list">
      {experience.map(job => <ExperienceItem key={job.company} job={job} heading={heading} />)}
    </ol>
  );
}
