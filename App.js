import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import UserPortal from "./UserPortal";
import AdminDashboard from "./AdminDashboard";
import Login from "./pages/Login";

import FAQs from "./pages/FAQs/FAQs";
import Contact from "./pages/Contact";
import palaxiLogo from "./products/pal_logo_cropped.png";

function App() {
  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav className="navbar">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div className="logo"><img src={palaxiLogo} alt="Palaxi Pharmaceuticals" /></div>
          </Link>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/faqs">FAQs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login" className="login-nav-btn">Sign In</Link></li>
          </ul>
        </nav>

        {/* Routes */}
        <main style={{ paddingTop: '72px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/user-portal" element={<UserPortal />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/login" element={<Login />} />

            <Route path="/faqs" element={<FAQs/>} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-inner">
            {/* Brand column */}
            <div className="footer-brand">
              <span className="footer-logo-text">Palaxi Biosciences</span>
              <p className="footer-tagline">
                Leading the future of injectable pharmaceutical technology
                through science and integrity.
              </p>
              <div className="footer-social">
                <a href="/" aria-label="Share" className="footer-icon-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                </a>
                <a href="/" aria-label="Website" className="footer-icon-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </a>
              </div>
            </div>

            {/* Products column */}
            <div className="footer-col">
              <h4 className="footer-col-title">PRODUCTS</h4>
              <ul className="footer-links">
                <li><a href="/products">Injectables</a></li>
                <li><a href="/products">Lyophilized</a></li>
                <li><a href="/products">Oncology Range</a></li>
                <li><a href="/products">Critical Care</a></li>
              </ul>
            </div>

            {/* Company column */}
            <div className="footer-col">
              <h4 className="footer-col-title">COMPANY</h4>
              <ul className="footer-links">
                <li><a href="/about">About Us</a></li>
                <li><a href="/about">Manufacturing</a></li>
                <li><a href="/about">R&amp;D Capabilities</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>

            {/* Resources column */}
            <div className="footer-col">
              <h4 className="footer-col-title">RESOURCES</h4>
              <ul className="footer-links">
                <li><a href="/">Privacy Policy</a></li>
                <li><a href="/">Terms of Service</a></li>
                <li><a href="/" className="footer-link-highlight">Pharmacovigilance</a></li>
                <li><a href="/">Sitemap</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Palaxi Biosciences · WHO-GMP Certified</span>
          </div>
        </footer>

      </div>
    </Router>
  );
}

export default App;