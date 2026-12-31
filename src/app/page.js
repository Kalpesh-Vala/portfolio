import { ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import About from '@/components/About';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import { Container, Section, NewTabLink } from '@/components/ui';
import { projects } from '@/data/projects';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <Container as="main" id="main" tabIndex={-1}>
      <Hero />
      <Section id="experience" title="Experience"><Experience /></Section>
      <Section id="projects" title="Selected Projects">
        <Projects projects={projects.filter(project => project.featured)} />
        <NewTabLink className="action-link archive-link" href="/projects">View all projects <ArrowRight aria-hidden="true" size={16} /></NewTabLink>
      </Section>
      <Section id="skills" title="Technical Skills"><Skills /></Section>
      <Section id="about" title="About & Education"><About /></Section>
      <Section id="achievements" title="Certifications & Achievements"><Achievements /></Section>
      <Section id="contact" title="Contact"><Contact /></Section>
    </Container>
  );
}
