import Link from 'next/link';
import { profile } from '@/data/portfolio';

const portfolioOrigin = new URL(profile.url).origin;

export function Container({ as: Element = 'div', className = '', ...props }) {
  return <Element className={`container ${className}`} {...props} />;
}

export function SectionHeading({ id, children }) {
  return <h2 id={id} className="section-heading">{children}</h2>;
}

export function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="section">
      <SectionHeading id={`${id}-heading`}>{title}</SectionHeading>
      <div className="section-content">{children}</div>
    </section>
  );
}

export function SiteLink({ href, children, ...props }) {
  const url = new URL(href, portfolioOrigin);
  if (!['http:', 'https:'].includes(url.protocol)) {
    return <a href={href} {...props}>{children}</a>;
  }
  if (url.origin === portfolioOrigin) {
    if (url.pathname.endsWith('.pdf')) {
      return <a href={href} {...props}>{children}</a>;
    }
    return <Link href={href} {...props}>{children}</Link>;
  }
  return (
    <a href={href} {...props} target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-hint">
      {children}
    </a>
  );
}

export function Button({ href, children, download, variant = 'primary' }) {
  const className = `button button--${variant}`;
  if (download) return <a className={className} href={href} download={download}>{children}</a>;
  return <SiteLink className={className} href={href}>{children}</SiteLink>;
}

export function Technologies({ items }) {
  return <p className="technologies">{items.join(' · ')}</p>;
}
