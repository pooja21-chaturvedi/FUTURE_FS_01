import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const pages = {
  hero: Hero,
  about: About,
  skills: Skills,
  projects: Projects,
  education: Education,
  certifications: Certifications,
  contact: Contact,
};

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash]);

  const Page = pages[hash.slice(1)] || Hero;

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "75vh" }}>
        <Page />
      </main>
      <Footer />
    </>
  );
}
