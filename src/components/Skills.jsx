const skills = {
  Programming: "C++, Java, Python, JavaScript",
  Frontend: "HTML, CSS, React",
  Backend: "Node.js, Express",
  Database: "PostgreSQL, MySQL",
  Tools: "Git, GitHub, VS Code",
};

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="grid">
        {Object.entries(skills).map(([group, list]) => (
          <div className="card" key={group}>
            <h3>{group}</h3>
            <p>{list}</p>
          </div>
        ))}
      </div>
    </section>
  );
}