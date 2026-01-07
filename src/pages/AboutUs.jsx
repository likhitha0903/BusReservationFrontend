import React from "react";
import "../styles/about.css";

const AboutUs = () => {
  return (
    <>
      {/* ================= HERO BANNER ================= */}
      <section className="about-hero">
        <div className="container">
          <div className="row align-items-center min-vh-80">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="hero-title mb-4">
                Driving Your Journey, Powering Your Dreams
              </h1>
              <p className="hero-subtitle mb-5">
                For over a decade, we've been connecting millions of travelers across the country
                with safe, reliable, and comfortable bus travel experiences.
              </p>
              <div className="hero-stats">
                <div className="row g-4">
                  <div className="col-6 col-md-3">
                    <div className="stat-box">
                      <h3>2M+</h3>
                      <p>Happy Travelers</p>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="stat-box">
                      <h3>50K+</h3>
                      <p>Daily Bookings</p>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="stat-box">
                      <h3>500+</h3>
                      <p>Bus Operators</p>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="stat-box">
                      <h3>5000+</h3>
                      <p>Routes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="story-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div className="story-image">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Our journey"
                  className="img-fluid rounded-4 shadow"
                />
                <div className="experience-badge">
                  <div className="badge-content">
                    <span className="years">12+</span>
                    <span className="label">Years of Excellence</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="story-content ps-lg-5">
                <h2 className="section-title mb-4">
                  Our <span className="text-primary">Journey</span>
                </h2>
                <p className="lead mb-4">
                  What started as a small initiative in 2012 has grown into one of India's 
                  leading bus ticket booking platforms.
                </p>
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-year">2012</div>
                    <div className="timeline-content">
                      <h5>The Beginning</h5>
                      <p>Launched with just 50 bus operators in 5 states</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-year">2016</div>
                    <div className="timeline-content">
                      <h5>National Expansion</h5>
                      <p>Expanded operations to all 28 states and 8 union territories</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-year">2020</div>
                    <div className="timeline-content">
                      <h5>Digital Transformation</h5>
                      <p>Launched mobile app and introduced contactless travel</p>
                    </div>
                  </div>
                  <div className="timeline-item">
                    <div className="timeline-year">2024</div>
                    <div className="timeline-content">
                      <h5>Industry Leader</h5>
                      <p>Became the most trusted bus booking platform in India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR MISSION & VISION ================= */}
      <section className="mission-section bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Our Mission & Vision</h2>
            <p className="section-subtitle">Driving change in the travel industry</p>
          </div>
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="mission-card">
                <div className="mission-icon">
                  <i className="bi bi-bullseye"></i>
                </div>
                <h3 className="mission-title">Our Mission</h3>
                <p className="mission-text">
                  To make bus travel accessible, affordable, and enjoyable for every Indian 
                  by leveraging technology to create seamless booking experiences and 
                  building trust through transparent operations.
                </p>
                <ul className="mission-list">
                  <li>
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    Democratize bus travel across India
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    Ensure 100% ticket confirmation
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    Provide best-in-class customer support
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    Maintain price transparency
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="vision-card">
                <div className="vision-icon">
                  <i className="bi bi-eye"></i>
                </div>
                <h3 className="vision-title">Our Vision</h3>
                <p className="vision-text">
                  To become the most trusted travel companion for every Indian, transforming 
                  how people experience bus travel through innovation, reliability, and 
                  customer-centric solutions.
                </p>
                <div className="vision-goals">
                  <div className="goal-item">
                    <div className="goal-icon">
                      <i className="bi bi-globe"></i>
                    </div>
                    <div className="goal-content">
                      <h5>Pan-India Presence</h5>
                      <p>Cover every corner of India by 2025</p>
                    </div>
                  </div>
                  <div className="goal-item">
                    <div className="goal-icon">
                      <i className="bi bi-robot"></i>
                    </div>
                    <div className="goal-content">
                      <h5>AI-Powered Travel</h5>
                      <p>Implement smart travel recommendations</p>
                    </div>
                  </div>
                  <div className="goal-item">
                    <div className="goal-icon">
                      <i className="bi bi-tree"></i>
                    </div>
                    <div className="goal-content">
                      <h5>Sustainable Travel</h5>
                      <p>Promote eco-friendly bus operators</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR VALUES ================= */}
      <section className="values-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">The principles that guide every decision we make</p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="value-card">
                <div className="value-icon trust">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h4>Trust</h4>
                <p>Building lasting relationships through transparency and reliability in every transaction.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="value-card">
                <div className="value-icon innovation">
                  <i className="bi bi-lightbulb"></i>
                </div>
                <h4>Innovation</h4>
                <p>Continuously improving our platform to enhance user experience and efficiency.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="value-card">
                <div className="value-icon customer">
                  <i className="bi bi-person-heart"></i>
                </div>
                <h4>Customer First</h4>
                <p>Putting our customers at the center of everything we do and build.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="value-card">
                <div className="value-icon integrity">
                  <i className="bi bi-gem"></i>
                </div>
                <h4>Integrity</h4>
                <p>Upholding the highest ethical standards in all our business practices.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================= OUR PARTNERS ================= */}
      <section className="partners-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Our Trusted Partners</h2>
            <p className="section-subtitle">Collaborating with industry leaders for better travel experiences</p>
          </div>
          <div className="partners-grid">
            <div className="partner-logo">
              <i className="bi bi-bus-front"></i>
              <span>National Travels</span>
            </div>
            <div className="partner-logo">
              <i className="bi bi-bus-front"></i>
              <span>SRS Travels</span>
            </div>
            <div className="partner-logo">
              <i className="bi bi-bus-front"></i>
              <span>VRL Travels</span>
            </div>
            <div className="partner-logo">
              <i className="bi bi-bus-front"></i>
              <span>Orange Travels</span>
            </div>
            <div className="partner-logo">
              <i className="bi bi-bus-front"></i>
              <span>KPN Travels</span>
            </div>
            <div className="partner-logo">
              <i className="bi bi-bus-front"></i>
              <span>Parveen Travels</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMMUNITY IMPACT ================= */}
      <section className="impact-section bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div className="impact-content">
                <h2 className="section-title mb-4">
                  Making a <span className="text-primary">Difference</span>
                </h2>
                <p className="lead mb-4">
                  Beyond business, we're committed to creating positive social impact 
                  through various community initiatives.
                </p>
                <div className="impact-stats">
                  <div className="row g-4">
                    <div className="col-6">
                      <div className="impact-stat">
                        <div className="impact-number">50,000+</div>
                        <div className="impact-label">Tickets Donated</div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="impact-stat">
                        <div className="impact-number">100+</div>
                        <div className="impact-label">Villages Connected</div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="impact-stat">
                        <div className="impact-number">5000+</div>
                        <div className="impact-label">Students Helped</div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="impact-stat">
                        <div className="impact-number">25L+</div>
                        <div className="impact-label">Trees Planted</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="impact-initiatives">
                <div className="initiative-card">
                  <div className="initiative-icon">
                    <i className="bi bi-heart-pulse"></i>
                  </div>
                  <div className="initiative-content">
                    <h5>Travel for Education</h5>
                    <p>Providing free bus tickets to underprivileged students for educational trips</p>
                  </div>
                </div>
                <div className="initiative-card">
                  <div className="initiative-icon">
                    <i className="bi bi-tree"></i>
                  </div>
                  <div className="initiative-content">
                    <h5>Green Travel Initiative</h5>
                    <p>Planting trees for every 100 tickets booked through our platform</p>
                  </div>
                </div>
                <div className="initiative-card">
                  <div className="initiative-icon">
                    <i className="bi bi-building"></i>
                  </div>
                  <div className="initiative-content">
                    <h5>Rural Connectivity</h5>
                    <p>Partnering with operators to connect remote villages to cities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="about-cta">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="cta-title mb-4">Join Us in Our Journey</h2>
              <p className="cta-text mb-5">
                Whether you're a traveler looking for comfortable journeys, a bus operator 
                wanting to expand your reach, or someone passionate about transforming 
                travel in India - we'd love to connect with you.
              </p>
              <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
                <a href="/contact" className="btn btn-primary btn-lg">
                  Get in Touch
                </a>
                <a href="/careers" className="btn btn-outline-primary btn-lg">
                  Join Our Team
                </a>
                <a href="/partners" className="btn btn-outline-primary btn-lg">
                  Partner With Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;