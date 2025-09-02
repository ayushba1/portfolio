import './index.css'; //  Keep this for Tailwind
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
function App() {
  return (
    <>
    <Header/>
    <div className="pt-20 px-4">
      <About/>
      <Projects/>
      <Skills/>
      <Timeline/>
      <Contact/>
      <Footer/>
    </div>
    </>
    
  );
}

export default App;
