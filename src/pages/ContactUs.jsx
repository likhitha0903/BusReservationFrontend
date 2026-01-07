import React from "react";
import "../styles/contact.css";

const ContactUs = () => {
  return (
    <section className="contact-page">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">
            Have questions or need help? We’re here for you.
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-card">
              <h4 className="mb-4">Send us a message</h4>

              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Your Message"
                      required
                    ></textarea>
                  </div>
                </div>

                <button className="btn btn-primary mt-4">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-lg-5">
            <div className="contact-info">
              <h4 className="mb-4">Get in touch</h4>

              <div className="info-item">
                <i className="bi bi-geo-alt"></i>
                <p>
                  Bus Reservation Pvt Ltd<br />
                  Hyderabad, Telangana, India
                </p>
              </div>

              <div className="info-item">
                <i className="bi bi-telephone"></i>
                <p>+91 98765 43210</p>
              </div>

              <div className="info-item">
                <i className="bi bi-envelope"></i>
                <p>support@busreservation.com</p>
              </div>

              <div className="info-item">
                <i className="bi bi-clock"></i>
                <p>24/7 Customer Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
