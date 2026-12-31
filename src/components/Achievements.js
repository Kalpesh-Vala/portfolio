import { SiteLink } from './ui';
import { achievements, certifications, otherCredentials } from '@/data/portfolio';

function CredentialList({ entries }) {
  return (
    <ul className="credential-list" role="list">
      {entries.map(({ title, detail, href }) => (
        <li key={title}>
          {href ? <SiteLink href={href}>{title}</SiteLink> : <span>{title}</span>}
          <span className="credential-detail">{detail}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Achievements() {
  return (
    <>
      <CredentialList entries={[...certifications, ...achievements]} />
      <details className="credentials-more">
        <summary>More certifications and activities</summary>
        <CredentialList entries={otherCredentials} />
      </details>
    </>
  );
}
