import { motion } from 'framer-motion';
import { Mail, Camera, Briefcase, Code } from 'lucide-react';

const Contact = () => {
  return (
    <section className="section-container" style={{ paddingBottom: '200px' }}>
      <div style={{ position: 'relative', textAlign: 'center' }}>
        
        <div style={{ display: 'inline-block', position: 'relative' }}>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}
          >
            and that's <br /> 
            <span className="accent-text">a wrap.</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, rotate: 10 }}
            whileInView={{ opacity: 1, rotate: 5 }}
            className="handwritten"
            style={{
              position: 'absolute',
              top: '-30px',
              right: '-60px',
              fontSize: '1.5rem',
              color: 'var(--text-secondary)',
              zIndex: 10
            }}
          >
            (for now)
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ marginTop: '60px', maxWidth: '600px', margin: '60px auto 0' }}
        >
          <div style={{ 
            background: 'white', 
            padding: '40px', 
            boxShadow: 'var(--paper-shadow)', 
            transform: 'rotate(-1deg)',
            position: 'relative'
          }}>
            <div className="tape tape-top-left" style={{ width: '80px', height: '25px' }}></div>
            
            <p className="playful" style={{ fontSize: '1.4rem', marginBottom: '30px' }}>
              Wanna collaborate or just say hi? <br />
              <strong>I'm always down for a chat!</strong>
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
              {[
                { icon: <Mail />, label: "Email", color: "#ff88bb", href: "mailto:shelyndeli@gmail.com" },
                { icon: <Code />, label: "GitHub", color: "#333", href: "https://github.com/shelyjain" },
                { icon: <Briefcase />, label: "LinkedIn", color: "#0077b5", href: "https://www.linkedin.com/in/shely-jain-4478a234b/?skipRedirect=true" },
                { icon: <Camera />, label: "Insta", color: "#e4405f", href: "https://www.instagram.com/theshelyjain/" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target={social.label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    gap: '8px',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <div style={{ 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '12px', 
                    background: '#f9f9f9', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: '1px solid #eee'
                  }}>
                    {social.icon}
                  </div>
                  <span className="playful" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{social.label}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <footer style={{ marginTop: '100px', opacity: 0.4, fontSize: '0.8rem' }}>
          &copy; 2026 SHELY JAIN. MADE WITH ✨ AND REACT.
        </footer>
      </div>
    </section>
  );
};

export default Contact;
