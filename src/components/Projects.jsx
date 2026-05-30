import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import digiMenuImg from '../assets/digimenu.jpeg';
import biasImg from '../assets/bias.png';

const Projects = () => {
  const projects = [
    {
      title: "DigiMenu",
      category: "Full Stack / AI Integration",
      description: "Simplifies restaurant operations with menu translation for multi-language accessibility, QR code generation for instant digital menu access, and AI-powered scanning to digitize existing paper menus. A seamless experience for both customers and restaurant owners.",
      skills: ["Python FastAPI", "Claude Vision OCR", "React"],
      image: digiMenuImg,
      github: "https://github.com/alexliao95311/menu-catalog",
      demo: "https://chinatown-seniors-app.vercel.app/",
      rotation: -2,
      delay: 0
    },
    {
      title: "Bias Detector",
      category: "AI / Web App",
      description: "A solution for the growing need for unbiased information in an era of widespread misinformation. Uses AI-powered tools to identify bias in news articles and images — cross-referencing sources against verified data and flagging stereotyped visual representations to help users make informed decisions.",
      skills: ["OpenAI API", "React", "REST API"],
      image: biasImg,
      github: "https://github.com/alexliao95311/bias-detector",
      demo: "http://20.3.246.40:8000/",
      rotation: 1,
      delay: 0.2
    }
  ];

  return (
    <section className="section-container">
      <div style={{ marginBottom: '80px', textAlign: 'center' }}>
        <h2 className="handwritten" style={{ fontSize: '3rem', color: 'var(--accent-pink)' }}>Selected Works</h2>
        <p className="playful" style={{ fontSize: '1.2rem' }}>things I poured my heart into</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '100px' }}>
        {projects.map((proj, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: proj.delay }}
            style={{ 
              maxWidth: '900px', 
              margin: i % 2 === 0 ? '0 auto 0 0' : '0 0 0 auto',
              width: '100%'
            }}
          >
            <div 
              style={{ 
                background: 'white', 
                padding: '1.5rem', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                transform: `rotate(${proj.rotation}deg)`,
                position: 'relative',
                borderRadius: '4px'
              }}
            >
              <div className="tape tape-top-right" style={{ width: '120px', background: 'rgba(255, 136, 187, 0.2)' }}></div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px', alignItems: 'center' }}>
                {/* Image Placeholder */}
                <div style={{ height: '350px', width: '100%', borderRadius: '2px', overflow: 'hidden' }}>
                  <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                {/* Details */}
                <div>
                  <span className="playful" style={{ color: 'var(--accent-pink)', fontWeight: 700 }}>{proj.category}</span>
                  <h3 style={{ fontSize: '2.5rem', margin: '10px 0 20px' }}>{proj.title}</h3>
                  <p style={{ marginBottom: '20px', fontSize: '1.05rem' }}>{proj.description}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                    {proj.skills.map((skill, j) => (
                      <span key={j} className="playful" style={{ background: 'rgba(255,136,187,0.12)', color: 'var(--accent-pink)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>{skill}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '20px' }}>
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                      <Code size={18} /> Code
                    </a>
                    <a href={proj.demo} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--accent-pink)' }}>
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
