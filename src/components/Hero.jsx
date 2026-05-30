import { motion } from 'framer-motion';
import heroPhoto from '/assets/hero_photo.jpg';

const Hero = () => {
  return (
    <section className="section-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div className="bg-accent-circle" style={{ top: '20%', left: '10%' }}></div>
      <div className="bg-accent-circle" style={{ bottom: '20%', right: '10%', background: '#b6e0ff' }}></div>

      <div style={{ position: 'relative', width: '100%', textAlign: 'center' }}>
        {/* Floating Notes */}
        <motion.div
          initial={{ opacity: 0, x: -50, rotate: -10 }}
          animate={{ opacity: 1, x: -20, rotate: -5 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="handwritten"
          style={{ position: 'absolute', top: '-60px', left: '10%', fontSize: '1.5rem', color: 'var(--text-secondary)' }}
        >
          Hi. Since you're new here.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 10 }}
          animate={{ opacity: 1, x: 20, rotate: 5 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="handwritten"
          style={{ position: 'absolute', top: '-40px', right: '10%', fontSize: '1.2rem', color: 'var(--text-secondary)' }}
        >
          let me be ya tour guide
        </motion.div>

        {/* Main Name Heading */}
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ 
              fontSize: 'clamp(5rem, 15vw, 12rem)', 
              color: 'var(--accent-pink)', 
              opacity: 0.8,
              WebkitTextStroke: '2px var(--accent-pink)',
              color: 'transparent',
              letterSpacing: '-0.05em'
            }}
          >
            SHELY
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ 
              fontSize: 'clamp(5rem, 15vw, 12rem)', 
              marginTop: '-0.4em',
              marginLeft: '0.2em',
              letterSpacing: '-0.02em'
            }}
          >
            JAIN
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', padding: '0 5%' }}
        >
          <span style={{ fontWeight: 600, letterSpacing: '0.1em', fontSize: '0.9rem' }}>
            HIGH-STRESS CODER BY NIGHT, <span style={{ color: 'var(--accent-pink)' }}>FUN-LOVING</span> BY DAY
          </span>
          <span className="handwritten" style={{ fontSize: '1.2rem' }}>By Shely Jain</span>
        </motion.div>

        {/* Polaroid with Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
          animate={{ opacity: 1, scale: 1, rotate: -5 }}
          transition={{ type: 'spring', damping: 12, delay: 1.2 }}
          className="polaroid"
          style={{ 
            position: 'absolute', 
            top: '55%', 
            left: '75%', 
            transform: 'translate(-50%, -50%)',
            width: '320px',
            height: '400px',
            zIndex: 10,
            overflow: 'hidden'
          }}
        >
          <img 
            src={heroPhoto} 
            alt="Shely Jain" 
            style={{ width: '100%', height: '80%', objectFit: 'cover' }} 
          />
          <p className="playful" style={{ marginTop: '0.5rem', textAlign: 'center', fontSize: '0.9rem' }}>Shely Jain ✨</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
