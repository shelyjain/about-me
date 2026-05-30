import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ position: 'relative' }}>
      {/* Background elements that persist across sections could go here */}
      
      <Hero />
      <About />
      <Projects />
      <Resume />
      <Contact />
      
      {/* Subtle Floating Doodle Elements */}
      <div 
        style={{ 
          position: 'fixed', 
          top: '10%', 
          right: '5%', 
          fontSize: '2rem', 
          opacity: 0.1, 
          pointerEvents: 'none',
          zIndex: -1
        }}
        className="playful"
      >
        ✎﹏﹏
      </div>
      <div 
        style={{ 
          position: 'fixed', 
          bottom: '20%', 
          left: '2%', 
          fontSize: '3rem', 
          opacity: 0.1, 
          pointerEvents: 'none',
          zIndex: -1
        }}
        className="playful"
      >
        ✦
      </div>
    </div>
  );
}

export default App;
