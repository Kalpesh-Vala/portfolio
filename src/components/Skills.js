import { skills } from '@/data/portfolio';

import { Braces, Layers, Server, Database, PanelsTopLeft, Terminal, Workflow } from 'lucide-react';

const icons = {
  Languages: Braces,
  'Data engineering': Layers,
  Backend: Server,
  Databases: Database,
  Frontend: PanelsTopLeft,
  'AI & automation': Workflow,
  'DevOps & tools': Terminal,
};

function SkillGroup({ group }) {
  const Icon = icons[group.title];
  return (
    <div>
      <dt>{Icon && <Icon size={19} aria-hidden="true" />}{group.title}</dt>
      <dd>{group.items.join(', ')}</dd>
    </div>
  );
}

export default function Skills() {
  return (
    <dl className="skill-grid">
      {skills.map(group => <SkillGroup key={group.title} group={group} />)}
    </dl>
  );
}
