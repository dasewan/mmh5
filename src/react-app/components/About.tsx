import React from 'react';

const About: React.FC = () => {
  return (
    <div>
      <div className="about-hero">
        <div className="container">
          <h1>About Us</h1>
          <p className="about-subtitle">Learn more about LendMax and our commitment to providing exceptional financial services</p>
        </div>
      </div>
      
      <div className="company-intro">
        <div className="container">
          <h2>Company Introduction</h2>
          <div className="intro-content">
            <p>LendMax is the ultimate lending platform designed specifically for the people of Nigeria. It is developed and operated by <strong>GRAYSVILLE TRADING LIMITED</strong>, a professional and reliable company dedicated to providing top-notch financial services.</p>
            
            <p>If you need a personal loan to cover unexpected expenses, LendMax is here to provide you with the financial support you need.</p>
          </div>
        </div>
      </div>
      
      <div className="service-features">
        <div className="container">
          <h2>Why Choose LendMax?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Anytime, Anywhere</h3>
              <p>With LendMax, you can apply for a loan anytime, anywhere. No more endless paperwork or waiting in long queues at the bank.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Simple & Fast</h3>
              <p>Our simple and user-friendly interface makes it easy for you to submit your application in just a few minutes. Just download the app, create an account, and start your loan application process.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Flexible Options</h3>
              <p>We understand that everyone's financial situation is different, which is why we offer a wide range of loan options and repayment plans tailored to your needs.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Customized Plans</h3>
              <p>Whether you prefer a short-term loan with quick repayment or a longer-term loan with lower monthly installments, we have you covered.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="company-info">
        <div className="container">
          <h2>GRAYSVILLE TRADING LIMITED</h2>
          <div className="company-details">
            <p>GRAYSVILLE TRADING LIMITED has a team of experienced financial experts who work diligently to ensure that the LendMax platform operates smoothly and adheres to all relevant regulations and standards.</p>
            
            <p>This allows users to have a worry-free borrowing experience, knowing that they are dealing with a legitimate and trustworthy loan provider.</p>
          </div>
        </div>
      </div>
      
      <div className="call-to-action">
        <div className="container">
          <h2>Get Started Today</h2>
          <p>Download the LendMax app now and experience the most trusted lending platform and the best service in Nigeria.</p>
          <div className="cta-buttons">
            <button className="cta-button primary">Download App</button>
            <button className="cta-button secondary">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
