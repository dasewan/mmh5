import React from 'react';

const Product: React.FC = () => {
  return (
    <div>
      <div className="product-hero">
        <div className="container">
          <h1>Are you looking for a reliable solution to meet your short-term financial needs?</h1>
          <p className="product-subtitle">Your search ends here—LendMax is here to help. We understand that life can be unpredictable, and sometimes you need a helping hand to navigate challenging times.</p>
        </div>
      </div>
      
      <div className="security-features">
        <div className="container">
          <h2>Security & Data Protection</h2>
          <div className="security-grid">
            <div className="security-card">
              <div className="security-icon">🔐</div>
              <h3>Advanced encryption mechanism</h3>
              <p>We adopt state-of-the-art encryption methods to safeguard your data during both transmission and storage phases.</p>
            </div>
            
            <div className="security-card">
              <div className="security-icon">🛡️</div>
              <h3>Frequent security checks for data protection</h3>
              <p>Regular audits and security analyses are conducted to ensure our security protocols remain up to date and effective against emerging threats.</p>
            </div>
            
            <div className="security-card">
              <div className="security-icon">👤</div>
              <h3>Users have full control over their data!</h3>
              <p>You can review, modify, or remove your personal details at any time.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="loan-details">
        <div className="container">
          <h2>Loan Information</h2>
          <div className="loan-info-grid">
            <div className="loan-info-card">
              <div className="loan-icon">💰</div>
              <h3>Loan Amount</h3>
              <p className="loan-amount">Up to 500,000 Naira</p>
              <p>The loan amounts can reach up to 500,000 Naira</p>
            </div>
            
            <div className="loan-info-card">
              <div className="loan-icon">⚡</div>
              <h3>Quick Application</h3>
              <p className="loan-time">Approval within 3 minutes</p>
              <p>Apply promptly, obtain immediate approval, and get the funds within minutes. Nearly all applications are cleared within 3 minutes.</p>
            </div>
            
            <div className="loan-info-card">
              <div className="loan-icon">🏦</div>
              <h3>Direct Deposit</h3>
              <p className="loan-deposit">Instant Bank Transfer</p>
              <p>Once your loan is approved, the money will be directly deposited into your bank account.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="user-evaluation">
        <div className="container">
          <h2>User Evaluation</h2>
          <div className="evaluation-content">
            <p>Please note that the loan approval and disbursal process may vary depending on your individual eligibility and the app's internal policies. Make sure to read and understand the terms and conditions before applying for a loan.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
