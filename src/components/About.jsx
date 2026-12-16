const highlights = [
  ["🎓", "Education", "B.Tech CSIT at KIET, CGPA 8.72"],
  ["💻", "Development", "Python, Java, JavaScript and web projects"],
  ["🤖", "AI and ML", "Resume screening and computer vision projects"],
  ["📊", "Data Analytics", "Dashboards with Power BI, PostgreSQL and Excel"],
];

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="about-banner">
        <h3>Turning ideas and data into useful applications</h3>
        <p>I am Pooja Chaturvedi, a Computer Science and IT undergraduate at KIET Group of Institutions, Ghaziabad. I enjoy building software that solves real problems.</p>
        <p>My interests include full-stack development, artificial intelligence and data analytics. I am keen to keep learning, work with a team and grow as a developer.</p>
      </div>
      <div className="grid">
        {highlights.map(([icon, title, text]) => (
          <div className="card about-card" key={title}>
            <span>{icon}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
