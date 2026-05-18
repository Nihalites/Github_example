// components/Footer.jsx — Global footer component
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-content">
          <div className="footer-brand">
            <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>🎓</span>
            <strong>Edova CI/CD Demo</strong>
          </div>
          <p className="footer-text">
            Built for practicing GitHub Actions, PR workflows, and JWT authentication.
          </p>
        </div>
        
        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-link"
          >
            GitHub
          </a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>© {currentYear} Edova Co Teacher Demo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
