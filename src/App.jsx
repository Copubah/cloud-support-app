import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

function App() {
  const [status, setStatus] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [activeService, setActiveService] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('SENDING')

    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        e.target,
        'YOUR_PUBLIC_KEY'
      )
      
      setStatus('SUCCESS')
      e.target.reset()
      setTimeout(() => setStatus(''), 5000)
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('ERROR')
      setTimeout(() => setStatus(''), 5000)
    }
  }

  const services = [
    {
      icon: '☁️',
      title: 'AWS Migration',
      description: 'Seamlessly migrate your infrastructure to AWS with zero downtime. Expert planning and execution for EC2, RDS, S3, and more.',
      features: ['Zero downtime migration', 'EC2, RDS, S3 expertise', 'Complete data integrity']
    },
    {
      icon: '⚙️',
      title: 'AWS Management',
      description: '24/7 monitoring and management of your AWS infrastructure. Proactive optimization and cost reduction strategies.',
      features: ['24/7 monitoring', 'Proactive alerts', 'Cost optimization']
    },
    {
      icon: '🔒',
      title: 'AWS Security',
      description: 'Enterprise-grade security with AWS IAM, CloudTrail, and GuardDuty. Keep your data safe and meet compliance requirements.',
      features: ['IAM best practices', 'CloudTrail monitoring', 'Compliance ready']
    },
    {
      icon: '📊',
      title: 'Cost Optimization',
      description: 'Maximize AWS performance and minimize costs with CloudWatch. Advanced analytics and continuous improvement.',
      features: ['Cost analysis', 'Resource optimization', 'Savings recommendations']
    },
    {
      icon: '🚀',
      title: 'AWS DevOps',
      description: 'Streamline your pipeline with CodePipeline, CodeBuild, and CodeDeploy. CI/CD automation and infrastructure as code with CloudFormation.',
      features: ['CI/CD pipelines', 'Infrastructure as Code', 'Automated deployments']
    },
    {
      icon: '💬',
      title: '24/7 AWS Support',
      description: 'Round-the-clock AWS expert support whenever you need it. Fast response times and dedicated account management.',
      features: ['Instant response', 'Expert engineers', 'Dedicated account manager']
    }
  ]

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">CloudSupport</div>
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
            <span className={mobileMenuOpen ? 'open' : ''}></span>
          </button>
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a></li>
            <li><a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a></li>
            <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h1>
          AWS Cloud Solutions <br />
          <span className="gradient-text">& Expert Support</span>
        </h1>
        <p>
          Specialized AWS migration, management, and optimization services. 
          99.9% uptime SLA. Your trusted AWS partner with 5 years of expertise.
        </p>
        <div className="cta-buttons">
          <a href="#contact" className="btn btn-primary">Get Started</a>
          <a href="#services" className="btn btn-secondary">Learn More</a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`service-card ${activeService === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
              onClick={() => setActiveService(activeService === index ? null : index)}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {activeService === index && (
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>✓ {feature}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="features-container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-number">99.9%</div>
              <h4>Uptime SLA</h4>
              <p>Guaranteed reliability</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">24/7</div>
              <h4>AWS Support</h4>
              <p>Always available</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">50+</div>
              <h4>Clients</h4>
              <p>Trusted worldwide</p>
            </div>
            <div className="feature-item">
              <div className="feature-number">5+</div>
              <h4>Years</h4>
              <p>AWS expertise</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2 className="section-title">Get In Touch</h2>
        <p>Ready to transform your AWS infrastructure? Contact us today.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="user_name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="user_email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={status === 'SENDING' || status === 'SUCCESS'}
          >
            {status === 'SENDING' ? 'Sending...' : status === 'SUCCESS' ? 'Message Sent!' : 'Send Message'}
          </button>
          {status === 'SUCCESS' && (
            <p style={{ color: 'green', marginTop: '1rem' }}>
              Thank you! We'll get back to you soon.
            </p>
          )}
          {status === 'ERROR' && (
            <p style={{ color: 'red', marginTop: '1rem' }}>
              Oops! There was a problem. Please try again.
            </p>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="logo">CloudSupport</div>
          <p>© 2025 CloudSupport. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default App
