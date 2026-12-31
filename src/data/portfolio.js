export const profile = {
  name: 'Kalpesh Vala',
  role: 'Software Engineer\u00a0I at MAQ Software',
  description: 'I build backend systems, data pipelines and AI tools that help teams investigate incidents and keep reporting reliable.',
  about: 'I’m interested in how backend systems and data pipelines behave when things go wrong. I like making failures easier to diagnose, building checks into routine workflows, and keeping systems straightforward to maintain.',
  url: 'https://kalpesh-vala.vercel.app',
  email: 'valakalpesh6175@gmail.com',
  github: 'https://github.com/Kalpesh-Vala',
  linkedin: 'https://www.linkedin.com/in/kalpesh-vala-1b2458249',
  resume: '/resume.pdf',
};

export const education = {
  school: 'Nirma University',
  degree: 'B.Tech. in Computer Science and Engineering',
  dates: '2022–2026',
  cgpa: '8.36/10',
};

export const experience = [
  {
    company: 'MAQ Software',
    role: 'Software Engineer I',
    dates: 'Jan 2026–present',
    progression: 'Promoted from Associate Software Engineer',
    highlights: [
      'Built an incident triage tool with the OpenAI API and Power Automate. It uses past incidents and ownership records to suggest likely causes and notify responders in Teams.',
      'Migrated on-premises data pipelines to Microsoft Fabric, building ingestion and PySpark transformations for Delta Lake tables.',
      'Automated daily data, filter and visual checks across 14 Power BI reports using Python and Playwright.',
      'Built an Apache Kafka proof of concept to collect report refresh events, test results and validation failures.',
    ],
    technologies: ['Python', 'Playwright', 'Microsoft Fabric', 'Power BI', 'PySpark'],
  },
  {
    company: 'The Special Character',
    role: 'Full Stack Developer Intern',
    dates: 'May–Jul 2025',
    highlights: [
      'Developed and integrated product, category and payment APIs during a migration from WordPress to Next.js and Medusa.js.',
      'Reviewed pull requests and coordinated merges through a shared integration branch.',
    ],
    technologies: ['Medusa.js', 'Next.js', 'REST APIs', 'Git'],
  },
];

export const skills = [
  { title: 'Languages', items: ['Java', 'Python', 'SQL', 'Go', 'JavaScript', 'TypeScript', 'C++', 'DAX'] },
  { title: 'Data engineering', items: ['PySpark', 'Microsoft Fabric', 'Delta Lake', 'Parquet', 'Azure Data Factory', 'Power BI', 'Kafka (proof of concept)'] },
  { title: 'Backend', items: ['Spring Boot', 'REST APIs', 'Gin', 'Flask', 'Node.js', 'Express.js', 'WebSockets'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS'] },
  { title: 'AI & automation', items: ['OpenAI API', 'Power Automate', 'Copilot Studio', 'Playwright'] },
  { title: 'DevOps & tools', items: ['Git', 'Docker', 'Linux', 'Kubernetes', 'Jenkins', 'Azure DevOps', 'Prometheus', 'Postman'] },
];

const linkedInCredentials = `${profile.linkedin}/details/certifications/`;

function microsoftCredential(id) {
  return `https://learn.microsoft.com/api/credentials/share/en-us/ValaKalpeshAshvinbhaiMAQSoftware-1602/${id}?sharingId=39A9736D404733B9`;
}

export const certifications = [
  { title: 'Fabric Analytics Engineer Associate', detail: 'Microsoft · DP-600', href: microsoftCredential('F87A2C2F5C7C82F6') },
  { title: 'Fabric Data Engineer Associate', detail: 'Microsoft · DP-700', href: microsoftCredential('F527A0F01A4B665F') },
  { title: 'SQL AI Developer Associate', detail: 'Microsoft · DP-800', href: microsoftCredential('877D68DE25389812') },
  { title: 'Agentic AI Business Solutions Architect Expert', detail: 'Microsoft', href: microsoftCredential('5059D32B897166DD') },
  { title: 'Azure AI Apps and Agents Developer Associate', detail: 'Microsoft', href: microsoftCredential('4AE4C54709813470') },
  { title: 'GitHub Copilot', detail: 'GitHub', href: microsoftCredential('CB0904FED990B8FB') },
];

export const achievements = [
  { title: 'National Research Symposium 2025', detail: 'Second place, poster presentation · Nirma University' },
  { title: 'Certificate of Scholar', detail: 'Semester II · Nirma University' },
];

export const otherCredentials = [
  { title: 'AWS Academy Cloud Foundations', detail: 'AWS Academy · 2025', href: 'https://www.credly.com/badges/729329cb-52e5-4ba2-bed2-eecbc94e4caa/public_url' },
  { title: 'Hack-NU-thon 6.0', detail: 'Finalist · 2025', href: 'https://certificate.givemycertificate.com/c/d0d58073-966f-46a3-a906-b5016068ecb3' },
  { title: 'Aspire Leaders Program', detail: 'Modules 1 and 2 · 2024', href: linkedInCredentials },
  { title: 'Complete Kubernetes Guide', detail: 'Udemy · 2024', href: 'https://www.udemy.com/certificate/UC-76bde9e9-e159-43c7-a98a-9146f53bf5ba/' },
  { title: 'Smart India Hackathon', detail: 'Participation' },
];
