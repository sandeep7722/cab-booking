import React from 'react';

export default function FooterSection() {
  return (
    <footer className="footer-section" aria-label="Footer">
      <div className="footer-wrap">
        <div className="footer-card">
          <div className="footer-col footer-col-logo">
            <div className="footer-logo-title">Logo</div>
            <div className="footer-desc">
              Get the latest news and updates about our booking service.
            </div>
            <div className="footer-email">
              <label className="footer-email-label" htmlFor="footer-email">Email</label>
              <div className="footer-subscribe-row">
                <input id="footer-email" type="email" placeholder="Email" className="footer-email-input" />
                <button type="button" className="footer-subscribe-btn">Subscribe</button>
              </div>
              <div className="footer-privacy">We respect your privacy and only send relevant updates.</div>
            </div>
          </div>
          <FooterColumn title="Service" links={['Book a car', 'Browse cars', 'Car details', 'Contact us', 'Company']} />
          <FooterColumn title="About us" links={['Our story', 'Careers', 'Press', 'Blog', 'Follow us']} />
          <FooterColumn title="Facebook" links={['Facebook', 'Instagram', 'X', 'LinkedIn', 'YouTube']} copyright />
        </div>
        <div className="footer-bottom">
          <a href="#footer" className="footer-bottom-link">Privacy policy</a>
          <div className="footer-bottom-right">
            <a href="#footer" className="footer-bottom-link">Terms of service</a>
            <a href="#footer" className="footer-bottom-link">Cookie settings</a>
            <a href="#footer" className="footer-bottom-link">Cookies Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links, copyright }) {
  return (
    <div className="footer-col">
      <div className="footer-heading">{title}</div>
      {links.map((link) => (
        <a key={link} href="#footer" className="footer-link">{link}</a>
      ))}
      {copyright && <div className="footer-copyright">© 2025 RideBooking Portal. All rights reserved.</div>}
    </div>
  );
}
