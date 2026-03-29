import Starfield from './components/Starfield';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/index.css';

export default function App() {
  return (
    <>
      <Starfield />
      <Navbar />
      <Hero />
      <div className="glow-line" />
      <About />
      <div className="glow-line" />
      <Skills />
      <div className="glow-line" />
      <Experience />
      <div className="glow-line" />
      <Projects />
      <div className="glow-line" />
      <Blog />
      <div className="glow-line" />
      <Contact />
      <Footer />
    </>
  );
}
