import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "How much can I borrow?",
      answer: "LendMax offers loans with a maximum amount of 500,000 Naira. The exact credit amount will be evaluated by the system based on the information in your application."
    },
    {
      question: "How to Apply for a Loan?",
      answer: "You can download LendMax from the Google Playstore, register with your mobile number, and log in to apply for a loan."
    },
    {
      question: "How to Obtain the Loan Amount?",
      answer: "Log in to the application. After entering the requested personal information according to the process, we will evaluate your application after you complete it. This will determine whether you will be granted a line of credit. To ensure that you can obtain the loan amount smoothly, we recommend that you verify the validity of all your information."
    },
    {
      question: "I Made a Mistake While Completing My Profile. Can I Modify My Profile?",
      answer: "For the preservation and protection of personal data, modification is not allowed after the successful submission of your data. Please carefully check the information entered before sending it."
    },
    {
      question: "Can my loan limit be raised?",
      answer: "Yes. As long as you maintain good credit and repay your loans early or on time, you will get a higher limit."
    },
    {
      question: "How Long Does the Loan Approval Process Take?",
      answer: "1. After filling in all your personal data, most loan credit approvals will be processed within 3 minutes.\n2. Most loan deposit approvals are completed within 1 - 2 hours, with a maximum of 24 hours. If you haven't received your loan after 24 hours, please contact customer service."
    },
    {
      question: "How to Receive My Loan?",
      answer: "If your application is approved, usually the deposit will take about 2 - 3 hours to successfully reach your account. Bank transfers may be delayed due to system network issues, so don't worry too much. If the payment is successful, LendMax will send you a notification, so please be patient. LendMax will only start calculating interest from the day after the deposit is made. If you haven't received the deposit for more than 24 hours, please contact customer service."
    },
    {
      question: "Can the Loan Amount Be Increased?",
      answer: "LendMax regularly and reasonably evaluates the user's credit and offers an appropriate loan limit according to your solvency. We recommend that you maintain a good loan credit by making your payments on time, as maintaining a good credit will help you obtain a higher loan credit."
    },
    {
      question: "If My Loan Application Wasn't Approved, Can I Apply Again?",
      answer: "If your loan application isn't approved, you don't meet the requirements to apply for a loan from LendMax at this time. You will be sent a notification if you meet the application requirements and you can apply again."
    },
    {
      question: "Can I Cancel My Loan Application?",
      answer: "LendMax reasonably evaluates each loan based on each user's loan history, repayment ability, and credit. We recommend that you maintain a good credit by repaying your loan on time. If your loan application hasn't been approved, it means that you still don't meet the requirements to obtain a loan from LendMax. You will be sent a notification if you meet the application requirements and you can apply again."
    }
  ];

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <div>
      <div className="faq-hero">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p className="faq-subtitle">Find answers to common questions about our loan services</p>
        </div>
      </div>
      
      <div className="faq-content">
        <div className="container">
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${activeFAQ === index ? 'active' : ''}`}
              >
                <div 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3>{faq.question}</h3>
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
