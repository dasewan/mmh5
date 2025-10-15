import React, { useState } from 'react';

interface NavigationProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activePage, onPageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handlePageChange = (page: string) => {
    onPageChange(page);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Moimoi cash</h2>
        </div>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a 
              href="#home" 
              className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange('home');
              }}
            >
              Home
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="#product" 
              className={`nav-link ${activePage === 'product' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange('product');
              }}
            >
              Product
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="#faq" 
              className={`nav-link ${activePage === 'faq' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange('faq');
              }}
            >
              FAQ
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="#about" 
              className={`nav-link ${activePage === 'about' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handlePageChange('about');
              }}
            >
              About Us
            </a>
          </li>
        </ul>
        <div 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
