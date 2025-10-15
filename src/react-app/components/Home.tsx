import React from 'react';

interface HomeProps {
  onPageChange?: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  return (
    <div>
      <div className="hero-section">
        <div className="container">
          <h1>Welcome to Moimoi cash</h1>
          <p className="hero-subtitle">Your Smart Cash Management Solution</p>
        </div>
      </div>
      
      <div className="why-choose-section">
        <div className="container">
          <h2>Why choose MoimoiCash?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Easy Application</h3>
              <p>Our loan application process is simple and hassle-free. Just download the app, create an account, and fill out the online application form. It only takes a few minutes!</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Approval</h3>
              <p>Say goodbye to long waits. With MoimoiCash, you can get your loan approved in just hours or even minutes!</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Flexible Loan Amounts</h3>
              <p>Whether you need a small loan or a larger sum, we've got options tailored for you.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Customized Repayment Plans</h3>
              <p>We understand that everyone's financial situation is different, so we offer flexible repayment plans. Choose from weekly, bi-weekly, or monthly installments—whichever suits you best.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>No Hidden Fees</h3>
              <p>At MoimoiCash, we prioritize transparency. There are no hidden fees or charges, and all interest rates and repayment terms are clearly outlined before you accept the loan.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure and Reliable</h3>
              <p>Protecting your personal and financial information is our top priority. We use advanced encryption technology to ensure that your data is safe and secure.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="how-to-apply-section">
        <div className="container">
          <h2>How to apply for a loan on MoimoiCash?</h2>
          <div className="apply-content">
            <p>Please note that the loan approval and disbursal process may vary depending on your individual eligibility and the app's internal policies. Make sure to read and understand the terms and conditions before applying for a loan.</p>
          </div>
        </div>
      </div>
      
      <div className="legal-links-section">
        <div className="container">
          <div className="legal-links">
            <h3>Legal Documents</h3>
            <div className="legal-links-grid">
              <button 
                className="legal-link-btn"
                onClick={() => onPageChange?.('loan-agreement')}
              >
                📄 Loan Agreement
              </button>
              <button 
                className="legal-link-btn"
                onClick={() => onPageChange?.('privacy')}
              >
                🔒 Privacy Policy
              </button>
              <button 
                className="legal-link-btn"
                onClick={() => onPageChange?.('terms')}
              >
                📋 Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
