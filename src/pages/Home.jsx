import { Link } from 'react-router-dom';
import { Beaker, Shield, Zap, Globe, Mail, Phone, MapPin, ChevronRight, Star } from 'lucide-react';
import '../styles/Home.css';
import heroImg from '../assets/hero.png';
import glassBg from '../assets/glass-bg.png';

const Home = () => {
  return (
    <div className="home-container">
      <nav className="home-nav">
        <div className="brand">
          <Beaker className="brand-icon" size={32} />
          <span>LabResource</span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
          <Link to="/login" className="login-btn">Login</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content animate-fadeIn">
          <div className="badge glass-bright">
            <Star size={14} className="star-icon" />
            <span>Next-Gen Lab Management</span>
          </div>
          <h1>Modern Laboratory Resource Management</h1>
          <p>Streamline your university lab operations with our all-in-one resource tracking, booking, and maintenance system. Designed for precision and ease.</p>
          <div className="hero-btns">
            <Link to="/login" className="cta-primary">Get Started <ChevronRight size={18} /></Link>
            <a href="#about" className="cta-secondary">Learn More</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Modern Lab" className="hero-img-main" />
          <div className="glass-accent">
            <div className="accent-stats">
              <span className="stat-num">500+</span>
              <span className="stat-label">Resources Tracked</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="section-header">
          <h2>About LabResource</h2>
          <p>The standard in university research and resource optimization.</p>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <div className="card-icon-bg">
              <Beaker size={32} />
            </div>
            <h3>Efficiency</h3>
            <p>Reduce manual paperwork and track equipment status in real-time with automated workflows.</p>
          </div>
          <div className="about-card">
            <div className="card-icon-bg">
              <Globe size={32} />
            </div>
            <h3>Accessibility</h3>
            <p>Students can easily request resources from anywhere, with 24/7 cloud-based access.</p>
          </div>
          <div className="about-card">
            <div className="card-icon-bg">
              <Zap size={32} />
            </div>
            <h3>Organization</h3>
            <p>Maintain detailed logs of maintenance, usage, and user roles for complete accountability.</p>
          </div>
        </div>
      </section>

      <section id="features" className="features" style={{ backgroundImage: `url(${glassBg})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="section-header">
          <h2 style={{ color: '#fff' }}>Advanced Features</h2>
        </div>
        <div className="features-grid">
          <div className="feature-item">
            <Shield className="feature-icon" size={48} />
            <h3>Secure Management</h3>
            <p>Advanced role-based access control (RBAC) ensuring only authorized personnel access sensitive equipment.</p>
          </div>
          <div className="feature-item">
            <Zap className="feature-icon" size={48} />
            <h3>Real-time Analytics</h3>
            <p>Instant dashboards showing resource utilization, peak times, and upcoming maintenance needs.</p>
          </div>
          <div className="feature-item">
            <Globe className="feature-icon" size={48} />
            <h3>Smart Scheduling</h3>
            <p>Intelligent booking system that prevents double-booking and optimizes lab usage schedules.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="section-header">
          <h2>Connect With Us</h2>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get in touch</h3>
            <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Have questions about implementation? Our team is here to help you modernize your lab.</p>
            <div className="info-item">
              <Mail /> <span>support@labresource.edu</span>
            </div>
            <div className="info-item">
              <Phone /> <span>+1 (555) 123-4567</span>
            </div>
            <div className="info-item">
              <MapPin /> <span>123 University Ave, Science Building</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <textarea placeholder="Tell us about your lab needs..." required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; 2026 LabResource Management. Empowering Science through Technology.</p>
      </footer>
    </div>
  );
};

export default Home;
