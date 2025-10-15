import React from 'react';

interface LegalPageProps {
  onPageChange?: (page: string) => void;
}

export const LoanAgreement: React.FC<LegalPageProps> = () => {
  return (
    <div className="agreement-container">

      <div className="agreement-header">
        <h1>Loan Agreement</h1>
        <p>Terms and Conditions for Moimoi cash Loan Services</p>
      </div>
      
      <div className="parties-section">
        <h2>Parties to this Agreement</h2>
        <p><strong>Lender:</strong> GRAYSVILLE TRADING LIMITED</p>
        <p><strong>Borrower:</strong> [Customer Name]</p>
        <p><strong>Date:</strong> [Agreement Date]</p>
      </div>
      
      <div className="terms-section">
        <h2>Loan Terms</h2>
        <div className="terms-grid">
          <div className="term-item">
            <h3>Loan Amount</h3>
            <p>Up to 500,000 Naira</p>
          </div>
          <div className="term-item">
            <h3>Interest Rate</h3>
            <p>As per current market rates</p>
          </div>
          <div className="term-item">
            <h3>Repayment Period</h3>
            <p>Flexible terms available</p>
          </div>
        </div>
      </div>
      
      <div className="conditions-section">
        <h2>Terms and Conditions</h2>
        <ol>
          <li>The borrower agrees to repay the loan amount plus interest within the agreed timeframe.</li>
          <li>Late payment fees may apply for overdue payments.</li>
          <li>The borrower must provide accurate information during the application process.</li>
          <li>The lender reserves the right to modify terms with prior notice.</li>
          <li>This agreement is governed by Nigerian law.</li>
        </ol>
      </div>
      
      <div className="signature-section">
        <h2>Signatures</h2>
        <div className="signature-grid">
          <div className="signature-item">
            <p><strong>Borrower Signature:</strong></p>
            <div className="signature-line"></div>
            <p>Date: _______________</p>
          </div>
          <div className="signature-item">
            <p><strong>Lender Representative:</strong></p>
            <div className="signature-line"></div>
            <p>Date: _______________</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicy: React.FC<LegalPageProps> = () => {
  return (
    <div className="privacy-container">

      <div className="privacy-header">
        <h1>Privacy Policy</h1>
        <p>How we collect, use, and protect your personal information</p>
      </div>
      
      <div className="privacy-content">
        <h2>Information We Collect</h2>
        <p>We collect personal information that you provide to us when you apply for a loan, including:</p>
        <ul>
          <li>Personal identification information (name, address, phone number)</li>
          <li>Financial information (income, employment details)</li>
          <li>Bank account information for loan disbursement</li>
          <li>Device information and usage data</li>
        </ul>
        
        <h2>How We Use Your Information</h2>
        <p>We use your personal information to:</p>
        <ul>
          <li>Process your loan application</li>
          <li>Verify your identity and creditworthiness</li>
          <li>Disburse loan funds to your account</li>
          <li>Communicate with you about your loan</li>
          <li>Improve our services</li>
        </ul>
        
        <h2>Data Protection</h2>
        <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
        
        <h2>Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion of your data</li>
          <li>Withdraw consent for data processing</li>
        </ul>
        
        <h2>Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at:</p>
        <p>Email: privacy@moimoicash.com</p>
        <p>Phone: +234 XXX XXX XXXX</p>
      </div>
    </div>
  );
};

export const TermsOfService: React.FC<LegalPageProps> = () => {
  return (
    <div className="terms-container">
      <div className="terms-header">
        <h1>Terms of Service</h1>
        <p>Terms and conditions for using Moimoi cash services</p>
      </div>
      
      <div className="terms-content">
        <h2>Acceptance of Terms</h2>
        <p>By using our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
        
        <h2>Eligibility</h2>
        <p>To use our services, you must:</p>
        <ul>
          <li>Be at least 18 years old</li>
          <li>Be a Nigerian resident</li>
          <li>Provide accurate and complete information</li>
          <li>Have a valid bank account</li>
        </ul>
        
        <h2>Loan Services</h2>
        <p>We provide personal loan services with the following features:</p>
        <ul>
          <li>Loan amounts up to 500,000 Naira</li>
          <li>Quick approval process</li>
          <li>Flexible repayment terms</li>
          <li>Transparent fee structure</li>
        </ul>
        
        <h2>User Responsibilities</h2>
        <p>As a user, you agree to:</p>
        <ul>
          <li>Provide accurate information</li>
          <li>Repay loans according to agreed terms</li>
          <li>Keep your account information updated</li>
          <li>Use the service for lawful purposes only</li>
        </ul>
        
        <h2>Limitation of Liability</h2>
        <p>We shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services.</p>
        
        <h2>Modifications</h2>
        <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting.</p>
        
        <h2>Contact Information</h2>
        <p>For questions about these Terms of Service, contact us at:</p>
        <p>Email: support@moimoicash.com</p>
        <p>Phone: +234 XXX XXX XXXX</p>
      </div>
    </div>
  );
};
