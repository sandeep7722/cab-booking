import React from 'react';

const faqs = [
  ['How do I book?', 'Call us or use our online search. Enter your pickup and drop-off locations, select your car, and confirm the price. Booking takes minutes.'],
  ['What payment methods do you accept?', 'We accept all major credit cards, debit cards, and digital wallets. Payment is processed securely when you complete your booking.'],
  ['Can I cancel my booking?', 'Yes. Cancellations made before your pickup time are fully refundable. Check your booking details for the exact cancellation window.'],
  ['What if I need to change my ride?', 'Contact us before your scheduled pickup. We\'ll help you modify your destination, time, or car selection if available.'],
  ['Is my personal information safe?', 'We use industry-standard encryption to protect your data. Your privacy is important to us and we never share your information.']
];

export default function FaqSection({ onCallNotice, phoneNumber }) {
  function handleContactClick(e) {
    const isMobile = typeof navigator !== 'undefined' &&
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    if (!isMobile) {
      e.preventDefault();
      onCallNotice(`Please call ${phoneNumber} manually.`);
    }
  }

  return (
    <section className="faq-section" id="faq" aria-label="FAQs">
      <div className="faq-wrap">
        <h2 className="faq-title">FAQs</h2>
        <p className="faq-subtitle">
          Find answers to common questions about booking, payment, and our service.
        </p>

        <div className="faq-accordion" role="list">
          {faqs.map(([question, answer], idx) => (
            <details className="faq-item" key={question} open={idx === 0}>
              <summary className="faq-summary">
                <div className="faq-question">{question}</div>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="faq-footer">
          <div className="faq-footer-copy">
            <h3 className="faq-footer-title">Still have questions?</h3>
            <p className="faq-footer-text">Reach out to our support team anytime.</p>
          </div>
          <a className="faq-contact-btn primary-button" href={`tel:${phoneNumber}`} onClick={handleContactClick}>
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}
