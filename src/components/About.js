import { education, profile } from '@/data/portfolio';

export default function About() {
  return (
    <>
      <p className="reading-width">{profile.about}</p>
      <div className="education item-header">
        <div>
          <h3>{education.school}</h3>
          <p>{education.degree}</p>
          <p>CGPA {education.cgpa}</p>
        </div>
        <p className="item-date">{education.dates}</p>
      </div>
    </>
  );
}
