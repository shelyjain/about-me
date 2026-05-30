import { motion } from 'framer-motion';
import gtcPhoto from '/assets/gtc_photo.jpg';

const About = () => {
  return (
    <section className="section-container" style={{ overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
        
        {/* Left Side: Text Story */}
        <div style={{ position: 'relative' }}>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: '1.1rem', maxWidth: '400px', marginBottom: '2rem' }}
          >
            Volleyball player by day, AI enthusiast by night — and somehow always in the middle of a rom com or a good book.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ position: 'relative' }}
          >
            <div className="handwritten" style={{ color: 'var(--accent-pink)', fontSize: '1.5rem', marginBottom: '1rem' }}>
              "it's giving coder,"
            </div>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
              but make it <span className="accent-text">aesthetic.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ fontSize: '1.1rem', maxWidth: '450px' }}
          >
            CS student at Emerald High School obsessed with AI, machine learning, and building things that actually matter.
            <br /><br />
            <strong>Currently on the hunt for research opportunities — because why just study AI when you can build it?</strong>
          </motion.p>

          {/* Skills moved here to avoid overlap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ 
              marginTop: '40px',
              background: '#fff', 
              padding: '1.5rem', 
              boxShadow: 'var(--paper-shadow)',
              transform: 'rotate(-1deg)',
              maxWidth: '300px',
              position: 'relative'
            }}
          >
            <div className="tape tape-top-left" style={{ width: '60px', height: '20px' }}></div>
            <h4 className="playful" style={{ marginBottom: '0.5rem' }}>Skills I vibe with:</h4>
            <ul style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
              <li>✨ React / Next.js</li>
              <li>🚀 Node.js / Express App Dev</li>
              <li>🧠 Machine Learning</li>
              <li>⚡ Performance Ops</li>
            </ul>
          </motion.div>
        </div>

        {/* Right Side: Collage (Clean - No overlap) */}
        <div style={{ position: 'relative', height: '500px' }}>
          {/* Main Polaroid with GTC Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ type: 'spring', damping: 15 }}
            className="polaroid"
            style={{ 
              position: 'absolute', 
              top: '50px', 
              right: '20px', 
              width: '380px',
              zIndex: 5,
              overflow: 'hidden'
            }}
          >
            <div className="tape tape-top-right"></div>
            <img 
              src={gtcPhoto} 
              alt="NVIDIA GTC 2025" 
              style={{ width: '100%', height: '400px', objectFit: 'cover' }} 
            />
            <p className="playful" style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.8rem', lineHeight: '1.2' }}>
              mini-robotic dog at <br />NVIDIA GTC 2025!
            </p>
          </motion.div>

          {/* Doodles/Arrows */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ position: 'absolute', top: '10%', left: '10%', fontSize: '3rem', opacity: 0.2 }}
          >
            💫
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;
