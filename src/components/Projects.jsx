const git = "https://github.com/pooja21-chaturvedi";
const projects = [
  ["AI Resume Screening", "Predicts a suitable job role from a resume and suggests missing skills.", "Python, NLP, Streamlit", `${git}/AI-Resume-Screening`],
  ["AI Dashboard Generator", "Turns a CSV file into a dashboard with KPIs, charts and insights.", "Python, Pandas, Streamlit", `${git}/AI-Dashboard-Generator`],
  ["Vision Assist AI", "Object detection, currency recognition and voice guidance for visually impaired users.", "Python, OpenCV"],
  ["ShopNova", "A responsive e-commerce website with simple navigation.", "HTML, CSS, JavaScript"],
  ["HR Analytics Dashboard", "Analyzes employee performance, attendance and salaries.", "PostgreSQL, Power BI, Excel"],
  ["Bank Transaction Intelligence Dashboard", "Monitors transactions, customer spending and financial KPIs.", "PostgreSQL, Power BI, Excel"],
];

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map(([title, text, tech, link]) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            <p><strong>Tech:</strong> {tech}</p>
            {link && <a href={link}>GitHub</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
