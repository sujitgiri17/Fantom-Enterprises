import FBIcon from "../../assets/footerSocial/fb.png";
import LinkedInIcon from "../../assets/footerSocial/LinkedIn.png";
import InstagramIcon from "../../assets/footerSocial/insta.png";
import { whatsAppIcon } from "../../utils/svg";
import "./footer.style.scss";

const FooterComponent = () => {
  const socialLinks = [
    
    {
      href: "https://www.instagram.com/enterprisesfantom/?igsh=MWN1eDJua3Fkdmticw",
      icon: InstagramIcon,
      alt: "Follow us on Instagram",
      label: "Instagram",
      className: "instagram-icon"
    },
    {
      href: "https://www.linkedin.com/in/fantom-enterprises-257b1a2b6?original_referer=",
      icon: LinkedInIcon,
      alt: "Connect with us on LinkedIn",
      label: "LinkedIn"
    }
  ];

  const contactInfo = [
    {
      icon: "mail",
      type: "email",
      content: "info.fantom1@gmail.com",
      // Direct Gmail compose link
      href: "https://mail.google.com/mail/?view=cm&to=info.fantom1@gmail.com&su=Business%20Inquiry&body=Hello%20Fantom%20Enterprises%20Team,%0D%0A%0D%0AI%20would%20like%20to%20know%20more%20about%20your%20services."
    },
    {
      icon: "phone_in_talk",
      type: "phone",
      content: ["+91 9380582067", "+91 7975352621"],
      href: "tel:+919380582067"
    }
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        {/* Left Section */}
        <section className="footer__content" aria-labelledby="footer-heading">
          <h2 id="footer-heading" className="footer__heading">
            Need assistance with larger orders? Feel free to{" "}
            <span className="footer__highlight">get in touch</span> with us!
          </h2>
          
          <div className="footer__social">
            <p className="footer__social-label">Follow us:</p>
            <div className="social-links" role="list" aria-label="Social media links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-links__item ${social.className || ''}`}
                  aria-label={social.label}
                  role="listitem"
                >
                  <img 
                    src={social.icon} 
                    alt={social.alt}
                    loading="lazy"
                    width="40"
                    height="40"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Right Section */}
        <section className="footer__contact" aria-labelledby="contact-heading">
          <h3 id="contact-heading" className="footer__contact-title">Reach us at:</h3>
          
          {/* Addresses */}
          <div className="footer__addresses">
            <div className="address-item">
              <h4 className="address-item__title">Corporate Address</h4>
              <address className="address-item__content">
                229/S1, 3rd Cross Brindavan Extension,<br />
                Mico Layout, Arekere,<br />
                Bengaluru - 560078
              </address>
            </div>
            
            <div className="address-item">
              <h4 className="address-item__title">Branch Office</h4>
              <address className="address-item__content">
                1045/A/3, Plot No. 05,<br />
                Ujwal Nagar, Belagavi - 590016
              </address>
            </div>
          </div>

          {/* Contact Information */}
          <div className="footer__connect">
            <h3 className="footer__connect-title">Connect with us:</h3>
            
            {contactInfo.map((contact, index) => (
              <div key={index} className="contact-item">
                <span className="material-symbols-outlined contact-item__icon" aria-hidden="true">
                  {contact.icon}
                </span>
                <div className="contact-item__content">
                  {contact.type === 'email' ? (
                    <a 
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item__link"
                      aria-label={`Email us at ${contact.content}`}
                    >
                      {contact.content}
                    </a>
                  ) : (
                    contact.content.map((item, idx) => (
                      <span key={idx}>
                        <a 
                          href={`tel:${item}`}
                          className="contact-item__link"
                          aria-label={`Call us at ${item}`}
                        >
                          {item}
                        </a>
                        {idx < contact.content.length - 1 && (
                          <span className="contact-item__separator" aria-hidden="true"></span>
                        )}
                      </span>
                    ))
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <div className="whatsapp-contact">
              <a
                href="https://wa.me/917975352621"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-contact__link"
                aria-label="Message us on WhatsApp"
              >
                <span className="whatsapp-contact__icon" aria-hidden="true">
                  {whatsAppIcon()}
                </span>
                <span>Message us on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
};

export default FooterComponent;
