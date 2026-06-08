import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* Newsletter Area */}

      <div className="newsletter-area">

        <h1>
          Subscribe to <br />
          our newsletter
        </h1>

        <p>
          To make your stay special and even more memorable
        </p>

        <button>
          Subscribe Now
        </button>

      </div>

      {/* Divider */}

      <div className="footer-divider"></div>

      {/* Footer Content */}

      <div className="footer-content">

        <div>
          <h4>Company</h4>
          <p>Home</p>
          <p>Studio</p>
          <p>Service</p>
          <p>Blog</p>
        </div>

        <div>
          <h4>Terms & Policies</h4>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Explore</p>
          <p>Accessibility</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>Youtube</p>
          <p>Twitter</p>
        </div>

        <div>
          <h4>Terms & Policies</h4>
          <p>
            1498w Fluton ste, STE
            <br />
            2D Chicago, IL 63867
          </p>

          <p>(123) 456788000</p>
          <p>info@elementum.com</p>
        </div>

      </div>

      <div className="copyright">
        © 2026 Elementum. All rights reserved
      </div>

    </footer>
  );
}

export default Footer;