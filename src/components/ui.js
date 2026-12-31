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

export function NewTabLink({ children, ...props }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer" aria-description="Opens in a new tab">
      {children}
    </a>
  );
}

export function Button({ href, children, download, variant = 'primary' }) {
  const className = `button button--${variant}`;
  if (download) return <a className={className} href={href} download={download}>{children}</a>;
  return <NewTabLink className={className} href={href}>{children}</NewTabLink>;
}

export function Technologies({ items }) {
  return <p className="technologies">{items.join(' · ')}</p>;
}
