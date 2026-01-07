import React from "react";
import "../styles/home.css";

const Home = () => {
  return (
    <>
      {/* ================= HERO CAROUSEL ================= */}
      <section className="hero-section">
        <div
          id="heroCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                className="d-block w-100"
                alt="Comfortable bus journey"
              />
              <div className="carousel-caption">
                <h2>Travel Smarter, Book Easier</h2>
                <p>Fast, safe, and reliable bus reservations at your fingertips</p>
                <a href="/booking" className="btn btn-primary btn-hero">
                  Book Your Seat Now
                </a>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1509749837427-ac94a2553d0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                className="d-block w-100"
                alt="Scenic highway journey"
              />
              <div className="carousel-caption">
                <h2>Premium Travel Experience</h2>
                <p>Choose from 500+ trusted bus operators nationwide</p>
                <a href="/booking" className="btn btn-primary btn-hero">
                  Explore Routes
                </a>
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>
        </div>
      </section>

      {/* ================= QUICK BOOKING CARD ================= */}
      <section className="quick-booking-section">
        <div className="container">
          <div className="quick-booking-card">
            <div className="row g-0">
              <div className="col-lg-8">
                <div className="booking-form p-4 p-lg-5">
                  <h3 className="form-title">Plan Your Journey</h3>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="fromCity"
                          placeholder="Leaving from"
                        />
                        <label htmlFor="fromCity">From</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                          id="toCity"
                          placeholder="Going to"
                        />
                        <label htmlFor="toCity">To</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input
                          type="date"
                          className="form-control"
                          id="travelDate"
                        />
                        <label htmlFor="travelDate">Date of Journey</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <select className="form-select" id="passengers">
                          <option value="1">1 Passenger</option>
                          <option value="2">2 Passengers</option>
                          <option value="3">3 Passengers</option>
                          <option value="4">4 Passengers</option>
                        </select>
                        <label htmlFor="passengers">Passengers</label>
                      </div>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-search mt-4">
                    Search Buses
                  </button>
                </div>
              </div>
              <div className="col-lg-4 d-flex align-items-center justify-content-center p-4 p-lg-5 bg-primary text-white">
                <div className="booking-highlight">
                  <div className="highlight-icon mb-3">
                    <i className="bi bi-lightning-charge-fill fs-1"></i>
                  </div>
                  <h4>Instant Confirmation</h4>
                  <p className="mb-0">Get confirmed tickets in under 2 minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO SECTION ================= */}
      <section className="intro-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="intro-image">
                <img
                  src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  className="img-fluid rounded-3 shadow"
                  alt="Easy booking process"
                />
               
              </div>
            </div>
            <div className="col-lg-6">
              <div className="intro-content ps-lg-4">
                <h2 className="section-title mb-4">
                  Your Journey, <span className="text-primary">Simplified</span>
                </h2>
                <p className="intro-text mb-4">
                  Experience hassle-free bus ticket booking with our intuitive platform. 
                  We connect you with trusted operators, offer transparent pricing, 
                  and ensure a seamless journey from booking to boarding.
                </p>
                <div className="features-list">
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>Real-time seat availability</span>
                  </div>
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>Secure multiple payment options</span>
                  </div>
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>Instant e-ticket delivery</span>
                  </div>
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    <span>24/7 customer support</span>
                  </div>
                </div>
                <div className="stats mt-4">
                  <div className="row">
                    <div className="col-4">
                      <div className="stat-number">50K+</div>
                      <div className="stat-label">Happy Travelers</div>
                    </div>
                    <div className="col-4">
                      <div className="stat-number">200+</div>
                      <div className="stat-label">Bus Operators</div>
                    </div>
                    <div className="col-4">
                      <div className="stat-number">5000+</div>
                      <div className="stat-label">Routes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="features-section bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Why Travelers Choose Us</h2>
            <p className="section-subtitle">Experience the difference with our premium services</p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h5 className="feature-title">Secure Booking</h5>
                <p className="feature-desc">
                  Bank-level security for all transactions with SSL encryption
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-headset"></i>
                </div>
                <h5 className="feature-title">24/7 Support</h5>
                <p className="feature-desc">
                  Round-the-clock customer assistance via call, chat, and email
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-arrow-clockwise"></i>
                </div>
                <h5 className="feature-title">Easy Cancellation</h5>
                <p className="feature-desc">
                  Flexible cancellation policy with instant refund processing
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5 className="feature-title">Verified Reviews</h5>
                <p className="feature-desc">
                  Genuine traveler reviews to help you make informed decisions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="process-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Book your tickets in 4 simple steps</p>
          </div>
          <div className="process-steps">
            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-3">
                <div className="process-step">
                  <div className="step-number">01</div>
                  <div className="step-icon">
                    <i className="bi bi-search"></i>
                  </div>
                  <h5 className="step-title">Search</h5>
                  <p className="step-desc">Enter your route and travel date</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="process-step">
                  <div className="step-number">02</div>
                  <div className="step-icon">
                    <i className="bi bi-ticket-perforated"></i>
                  </div>
                  <h5 className="step-title">Select</h5>
                  <p className="step-desc">Choose bus and preferred seats</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="process-step">
                  <div className="step-number">03</div>
                  <div className="step-icon">
                    <i className="bi bi-credit-card"></i>
                  </div>
                  <h5 className="step-title">Pay</h5>
                  <p className="step-desc">Complete secure payment</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="process-step">
                  <div className="step-number">04</div>
                  <div className="step-icon">
                    <i className="bi bi-check-circle"></i>
                  </div>
                  <h5 className="step-title">Travel</h5>
                  <p className="step-desc">Board with e-ticket confirmation</p>
                </div>
              </div>
            </div>
            <div className="process-line"></div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="faq-section bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Find answers to common questions</p>
          </div>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="accordion" id="faqAccordion">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq1"
                    >
                      How do I book a bus ticket?
                    </button>
                  </h2>
                  <div
                    id="faq1"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      Simply enter your departure and destination cities, select your travel date, 
                      choose from available buses, select seats, and complete the payment. 
                      You'll receive an e-ticket instantly via email and SMS.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq2"
                    >
                      Can I cancel or modify my booking?
                    </button>
                  </h2>
                  <div
                    id="faq2"
                    className="accordion-collapse collapse"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      Yes! You can cancel or modify your booking from the 'My Bookings' section. 
                      Cancellation charges and modification fees depend on the operator's policy 
                      and time remaining before departure.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq3"
                    >
                      What payment methods are accepted?
                    </button>
                  </h2>
                  <div
                    id="faq3"
                    className="accordion-collapse collapse"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      We accept all major payment methods including credit/debit cards, 
                      net banking, UPI, and popular digital wallets. All transactions are 
                      secured with 256-bit SSL encryption.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq4"
                    >
                      How do I contact customer support?
                    </button>
                  </h2>
                  <div
                    id="faq4"
                    className="accordion-collapse collapse"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">
                      Our customer support team is available 24/7. You can reach us via 
                      phone at 1800-XXX-XXXX, email at support@busreserve.com, or 
                      through the live chat on our website and mobile app.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card text-center p-5 rounded-4 shadow">
            <h2 className="cta-title mb-3">Ready for Your Next Adventure?</h2>
            <p className="cta-text mb-4">
              Join thousands of happy travelers who trust us for their journey
            </p>
            <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
              <a href="/booking" className="btn btn-primary btn-lg">
                Book Your Ticket Now
              </a>
              <a href="/contact" className="btn btn-outline-primary btn-lg">
                Contact Support
              </a>
            </div>
            <div className="trust-badges mt-4">
              <span className="badge me-3">
                <i className="bi bi-shield-check me-1"></i> Secure Payment
              </span>
              <span className="badge me-3">
                <i className="bi bi-clock me-1"></i> 24/7 Support
              </span>
              <span className="badge">
                <i className="bi bi-award me-1"></i> Trusted Since 2015
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;