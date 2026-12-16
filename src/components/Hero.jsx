import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="hero">
      <h1>Hi, I'm Pooja Chaturvedi</h1>
      <h2>Full Stack Developer</h2>
      <p>I build responsive, user-friendly web applications.</p>

      <p>
        <a href="#projects">View Projects</a> |{" "}
        <a href="/resume.pdf" download>Download Resume</a>
      </p>

      <a href="https://github.com/pooja21-chaturvedi" aria-label="GitHub">
        <FaGithub size={28} />
      </a>{" "}
      <a href="https://www.linkedin.com/in/pooja-chaturvedi-01549a328" aria-label="LinkedIn">
        <FaLinkedin size={28} />
      </a>
    </section>
  );
}