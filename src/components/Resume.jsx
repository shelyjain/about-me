import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const Resume = () => {
  return (
    <section className="section-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
        
        {/* Handwritten Annotation */}
        <motion.div
          initial={{ opacity: 0, rotate: -10 }}
          whileInView={{ opacity: 1, rotate: -5 }}
          className="handwritten"
          style={{ 
            position: 'absolute', 
            top: '-40px', 
            right: '-100px', 
            fontSize: '1.2rem', 
            color: 'var(--text-secondary)',
            zIndex: 10
          }}
        >
          the "boring" stuff... but essential! →
        </motion.div>

        {/* Receipt Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ 
            background: '#fff', 
            padding: '40px 30px', 
            boxShadow: '0 4px 30px rgba(0,0,0,0.04)',
            fontFamily: 'monospace',
            color: '#333',
            borderTop: '5px solid var(--accent-pink)',
            position: 'relative'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
             <h3 className="playful" style={{ fontSize: '2rem', letterSpacing: '0.1em' }}>SHELY'S LOG</h3>
             <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>VERSION 2026.05.28</p>
          </div>

          <div style={{ borderTop: '1px dashed #ddd', paddingTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>EDUCATION</span>
              <span>[IN PROGRESS]</span>
            </div>
            <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>Computer Science student @ Emerald High School.<br />Specializing in AI/ML and data science.</p>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>INTERESTS</span>
              <span>[ACTIVE]</span>
            </div>
            <ul style={{ fontSize: '0.9rem' }}>
              <li style={{ marginBottom: '12px' }}>
                <strong>AI / Machine Learning</strong><br />
                Building intelligent systems that actually do something.
              </li>
              <li style={{ marginBottom: '12px' }}>
                <strong>Data Science</strong><br />
                Turning raw data into meaningful insight.
              </li>
              <li>
                <strong>Research</strong><br />
                Actively seeking AI research opportunities.
              </li>
            </ul>
          </div>

          <div style={{ borderTop: '1px dashed #ddd', marginTop: '30px', paddingTop: '20px', textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>CREDITS: INFINITE</p>
            <p style={{ fontSize: '0.7rem', marginTop: '10px', opacity: 0.6 }}>THANK YOU FOR VISITING!</p>
          </div>

          {/* Serrated Edge Pattern (Simulated with CSS) */}
          <div style={{ 
            position: 'absolute', 
            bottom: '-10px', 
            left: 0, 
            width: '100%', 
            height: '10px', 
            backgroundImage: 'linear-gradient(135deg, white 5px, transparent 0), linear-gradient(-135deg, white 5px, transparent 0)',
            backgroundSize: '10px 10px',
            backgroundRepeat: 'repeat-x'
          }}></div>
        </motion.div>

        {/* Download Button */}
        <motion.a
          href="/resume.pdf"
          download="Shely Jain - Resume 2026.pdf"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            marginTop: '40px',
            width: '100%',
            padding: '15px',
            background: 'var(--text-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontWeight: 600,
            fontSize: '1rem',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            textDecoration: 'none'
          }}
        >
          <Download size={20} /> DOWNLOAD FULL RESUME
        </motion.a>

      </div>
    </section>
  );
};

export default Resume;
