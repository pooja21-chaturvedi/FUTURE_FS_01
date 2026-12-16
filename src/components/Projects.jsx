const projects = [
  {
    title: "AI Resume Screening",
    text: "Reads a resume, predicts a suitable job role, scores it and suggests missing skills.",
    tech: "Python, Scikit-learn, NLP, Streamlit",
    github: "https://github.com/pooja21-chaturvedi/AI-Resume-Screening",
    live: "",
    image: "https://github.com/pooja21-chaturvedi/AI-Resume-Screening/raw/main/screenshots/home_page.png",
  },
  {
    title: "AI Dashboard Generator",
    text: "Turns a CSV file into a dashboard with KPIs, charts, forecasting and anomaly detection.",
    tech: "Python, Pandas, Scikit-learn, Streamlit",
    github: "https://github.com/pooja21-chaturvedi/AI-Dashboard-Generator",
    live: "",
    image: "https://github.com/pooja21-chaturvedi/AI-Dashboard-Generator/raw/main/screenshots/overview_page.png",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <img src={p.image} alt={`${p.title} screenshot`} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <p><strong>Tech:</strong> {p.tech}</p>
            <a href={p.github}>GitHub</a>{" "}
            {p.live && <a href={p.live}>Live Demo</a>}
          </article>
        ))}
      </div>
    </section>
  );
}