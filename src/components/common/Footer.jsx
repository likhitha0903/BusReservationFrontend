import React from 'react'
import { NavLink } from 'react-router-dom'
import "../../styles/footer.css";


const Footer = () => {
  return (
     <footer className="footer-light pt-4">
      <div className="container">
        <div className="row g-2">

          {/* ABOUT */}
          <div className="col-sm-12 col-md-3 col-lg-3"> 
            <h5 className='footer-heading'>Bus Reservation</h5>
            <p className='footer-body'>
              Book buses easily, safely, and quickly using our online bus
              reservation system.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="col-sm-12 col-md-3 col-lg-3 ">
            <h5 className='ms-5 footer-heading'>NAVIGATE</h5>
            <ul className="list-unstyled ms-5">
              <li><NavLink className="text-dark footer-text text-decoration-none " to="/">Home</NavLink></li>
              <li><NavLink className="text-dark footer-text text-decoration-none " to="/about">About</NavLink></li>
              <li><NavLink className="text-dark footer-text text-decoration-none " to="/buses">Buses</NavLink></li>
              <li><NavLink className="text-dark footer-text text-decoration-none " to="/contact">Contact</NavLink></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-sm-12 col-md-3 col-lg-3 text-start">
            <h5 className='footer-heading'>SUPPORT</h5>
            <ul className="list-unstyled my-1">

              <li><NavLink className="text-dark footer-text text-decoration-none" to="/buses">Help & FAQs</NavLink></li>
              <li><NavLink className="text-dark footer-text text-decoration-none" to="/buses">Privacy Policy</NavLink></li>
            </ul>
            <p className='footer-text my-0'>Email: support@busreservation.com</p>
            <p className='footer-text my-0'>Phone: +91 98765 43210</p>
          </div>

          {/* SERVICES */}
          <div className="col-sm-12 col-md-3 col-lg-3">
            <h6 className="footer-heading mb-3">Stay in the loop</h6>
        <p className=" mb-2 footer-text">
          Get updates on new features, dashboards and citizen tools.
        </p>

        <form className="smart-footer-form footer-text mb-2">
          <div className="input-group">
            <input type="email" className="form-control smart-footer-input"
                   placeholder="Enter your email" aria-label="Email"/>
            
          </div>
        </form>

        <div className="d-flex align-items-center gap-2 mb-2 mt-0 footer-text">
          <span>Follow:</span>
          <div className="d-flex gap-2">
            <a href="#" className="smart-footer-icon me-1"><i className="bi bi-linkedin"></i></a>
            <a href="#" className="smart-footer-icon me-1"><i className="bi bi-twitter-x"></i></a>
            <a href="#" className="smart-footer-icon me-1"><i className="bi bi-instagram"></i></a>
          </div>
        </div>
          </div>

        </div>

        <hr className="border-secondary" />

        {/* COPYRIGHT */}
        <div className="text-center pb-3">
          © 2025 Bus Reservation System. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
