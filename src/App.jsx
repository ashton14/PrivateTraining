import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  const scrollToSection = (sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setActiveSection('home')
      setIsMenuOpen(false)
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        const elementPosition = element.offsetTop - 80 // Account for fixed navbar
        window.scrollTo({ top: elementPosition, behavior: 'smooth' })
        setActiveSection(sectionId)
        setIsMenuOpen(false)
      }
    }
  }

  const handleScroll = () => {
    const scrollPosition = window.scrollY
    
    // Show/hide scroll to top button
    setShowScrollTop(scrollPosition > 300)
    
    // If at the very top, set home as active
    if (scrollPosition < 50) {
      setActiveSection('home')
      return
    }
    
    const sections = ['about', 'contact']
    const adjustedScrollPosition = scrollPosition + 100

    for (const section of sections) {
      const element = document.getElementById(section)
      if (element) {
        const { offsetTop, offsetHeight } = element
        if (adjustedScrollPosition >= offsetTop && adjustedScrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section)
          break
        }
      }
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setActiveSection('home')
  }

  // Force scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // EmailJS configuration from environment variables
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY


  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormMessage('')

    const form = e.target
    const formData = new FormData(form)
    
    try {
      // Send email using EmailJS
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      )
      
      setFormMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon!')
      form.reset()
    } catch (error) {
      console.error('EmailJS Error:', error)
      setFormMessage('Sorry, there was an error sending your message. Please try again or contact me directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img src="/pst_logo.png" alt="PST Logo" className="nav-logo-image" />
            <h2>Pure Soccer Training</h2>
          </div>
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <button 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => scrollToSection('home')}
            >
              Home
            </button>
            <button 
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => scrollToSection('about')}
            >
              Meet the Coach
            </button>
            <button 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => scrollToSection('contact')}
            >
              Book a Session
            </button>
          </div>
          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="section home-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Elevate Your Game with <span className="highlight">Pure Soccer Training</span>
            </h1>
            <p className="hero-subtitle">
              Professional private training sessions designed to develop speed, agility, 
              technical skills, and game intelligence for youth players in the Conejo Valley.
            </p>
          </div>
          
          <div className="session-overview">
            <h2>What to Expect in Each Session</h2>
            <div className="session-grid">
              <div className="session-card">
                <div className="session-icon">⚡</div>
                <h3>Speed & Agility</h3>
                <p>Build explosive speed and quick change of direction</p>
              </div>
              <div className="session-card">
                <div className="session-icon">🎯</div>
                <h3>Technical Skills</h3>
                <p>Master ball control, passing, shooting, and first touch fundamentals</p>
              </div>
              <div className="session-card">
                <div className="session-icon">⚽</div>
                <h3>Game Scenarios</h3>
                <p>Practice real-game situations to improve decision-making and awareness</p>
              </div>
              <div className="session-card">
                <div className="session-icon">🏆</div>
                <h3>Fun Competition</h3>
                <p>Learn to enjoy the beautiful game while maintaining a competitive mindset</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Meet the Coach</h2>
              <h3 className="coach-name">Ashton Alonge</h3>
              <p className="intro-text">
                With a passion for coaching young talent and a wealth of experience at the highest levels of soccer, 
                I'm dedicated to helping youth players develop and sharpen the fundamental skills that will put them
                on a path to success.
              </p>
              
              <div className="headshot-container">
                <div className="photo-item">
                  <img 
                    src="/headshot.JPEG" 
                    alt="Coach Headshot"
                    className="headshot-image"
                  />
                </div>
              </div>
              
              <div className="soccer-photos">
                <div className="photo-item">
                  <img 
                    src="/soccer1.JPEG" 
                    alt="Soccer Action Photo"
                    className="soccer-image"
                  />
                </div>
                <div className="photo-item">
                  <img 
                    src="/soccer2.JPEG" 
                    alt="Soccer Action Photo"
                    className="soccer-image"
                  />
                </div>
                <div className="photo-item">
                  <img 
                    src="/soccer3.JPEG" 
                    alt="Soccer Action Photo"
                    className="soccer-image"
                  />
                </div>
                <div className="photo-item">
                  <img 
                    src="/soccer4.JPEG" 
                    alt="Soccer Action Photo"
                    className="soccer-image"
                  />
                </div>
              </div>
              
              <div className="career-highlights">
                <h3>Career Experience</h3>
                <ul>
                  <li>
                    <div className="career-item-header">
                      <img src="/cp_logo.svg" alt="Cal Poly Logo" className="career-logo" />
                      <div className="career-title">
                        <strong>NCAA Division I</strong> - Cal Poly San Luis Obispo
                      </div>
                    </div>
                    <span className="career-description">5 years and 80+ appearances of Division I soccer, 2024 Big West Conference Champion.</span>
                  </li>
                  <li>
                    <div className="career-item-header">
                      <img src="/fusion_logo.svg" alt="Ventura Fusion Logo" className="career-logo" />
                      <div className="career-title">
                        <strong>Semi-Professional</strong> - Ventura Fusion
                      </div>
                    </div>
                    <span className="career-description">2024 Southwest Conference Champion, 10+ appearances in 2024 USL2 season.</span>
                  </li>
                  <li>
                    <div className="career-item-header">
                      <img src="/rsc_logo.jpg" alt="Real So Cal Logo" className="career-logo" />
                      <div className="career-title">
                        <strong>US Development Academy</strong> - Real So Cal Academy
                      </div>
                    </div>
                    <span className="career-description">#1 national ranking 2020, competed against 15+ MLS academies.</span>
                  </li>
                </ul>
              </div>

              <div className="philosophy">
                <h3>Coaching Philosophy</h3>
                <p>
                  My approach focuses on building confidence through skill mastery, creating an environment where 
                  players can take risks and learn from mistakes. I believe in developing the complete player - 
                  technically sound, tactically aware, and mentally strong. Every session is designed to be 
                  challenging yet enjoyable, ensuring players stay motivated and continue to grow their love for the game.
                </p>
              </div>
            </div>
         
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-content">
            <h2>Get Started Today</h2>
            <p className="contact-intro">
              Ready to take your game to the next level? Contact me to discuss training options 
              and schedule your first session!
            </p>
            
            <form className="contact-form" id="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="from_name" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="reply_to" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone_number" 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  placeholder="Tell me about your soccer goals and what you'd like to work on..."
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
            
            {formMessage && (
              <div className={`form-message ${formMessage.includes('error') ? 'error' : 'success'}`}>
                {formMessage}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Pure Soccer Training. Serving the Conejo Valley area.</p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button 
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  )
}

export default App