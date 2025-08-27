import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact">
      <div className="container">
        <div className="section-header">
          <h1 className="page-title">Get In Touch</h1>
          <div className="section-line"></div>
          <p className="page-subtitle">
            I'm always interested in learning opportunities, internships, and exciting projects.
            Let's discuss how we can work together!
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-header">
              <h3>Let's Connect</h3>
              <p>Feel free to reach out through any of these channels</p>
            </div>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <strong>Email</strong>
                  <a href="mailto:bishtn864@gmail.com">bishtn864@gmail.com</a>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">📱</div>
                <div className="contact-details">
                  <strong>Phone</strong>
                  <a href="tel:+916397150544">+91 6397150544</a>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">💼</div>
                <div className="contact-details">
                  <strong>LinkedIn</strong>
                  <a href="https://www.linkedin.com/in/nikhil-singh-bisht-08943431b" target="_blank" rel="noopener noreferrer">
                    nikhil-singh-bisht-08943431b
                  </a>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">🎓</div>
                <div className="contact-details">
                  <strong>Education</strong>
                  <span>3rd Year CS Student</span>
                </div>
              </div>
            </div>

            <div className="contact-availability">
              <h4>What I'm Looking For</h4>
              <p>As a student, I'm interested in:</p>
              <ul>
                <li>Summer internships</li>
                <li>Part-time opportunities</li>
                <li>Open source contributions</li>
                <li>Learning projects</li>
                <li>Mentorship opportunities</li>
              </ul>
            </div>
          </div>

          <div className="contact-form">
            <div className="form-header">
              <h3>Send a Message</h3>
              <p>I'll get back to you within 24 hours</p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your opportunity or project..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending Message...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="success-message">
                  <div className="success-icon">✅</div>
                  <div>
                    <strong>Thank you!</strong> Your message has been sent successfully.
                    I'll get back to you soon.
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="error-message">
                  <div className="error-icon">❌</div>
                  <div>
                    <strong>Oops!</strong> There was an error sending your message. 
                    Please try again or contact me directly via email.
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
