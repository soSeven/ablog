const skills = [
  { name: 'React', level: 90 },
  { name: 'TypeScript', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'Cloudflare Workers', level: 70 },
  { name: 'PostgreSQL', level: 75 },
  { name: 'Docker', level: 70 },
  { name: 'Git', level: 85 },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="section-title">技能</h2>
      <div className="skills-grid">
        {skills.map(skill => (
          <div key={skill.name} className="skill-card">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div
                className="skill-bar-fill"
                style={{ '--target-width': `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
