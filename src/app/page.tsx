import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Experience from '@/components/Experience/Experience';
import Services from '@/components/Services/Services';
import Projects from '@/components/Projects/Projects';
import Education from '@/components/Education/Education';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';
import portfolio from '@/data/portfolio.json';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero personal={portfolio.personal} />
        <About about={portfolio.about} personal={portfolio.personal} />
        <Skills skills={portfolio.skills} />
        <Experience experience={portfolio.experience} />
        <Services services={portfolio.services} />
        <Projects projects={portfolio.projects} />
        <Education education={portfolio.education} />
        <Contact contact={portfolio.contact} />
      </main>
      <Footer personal={portfolio.personal} />
    </>
  );
}
