const certificates = [
  { name: "AWS Certified Cloud Practitioner", by: "Amazon Web Services" },
  { name: "AWS Certified AI Practitioner", by: "Amazon Web Services" },
  { name: "Python Essentials", by: "Cisco Networking Academy" },
  { name: "Data Analytics Essentials", by: "Cisco Networking Academy" },
  { name: "Microsoft Power BI Certification", by: "Skill Course" },
  { name: "Java Developer Certification", by: "Infosys" },
  { name: "AI Tools Workshop Certification", by: "" },
];

export default function Certifications() {
  return (
    <section id="certifications">
      <h2>Certifications</h2>
      <div className="grid">
        {certificates.map((c) => (
          <div className="card" key={c.name}>
            <h3>{c.name}</h3>
            {c.by && <p>{c.by}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}