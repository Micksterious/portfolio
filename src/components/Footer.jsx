import React from "react";
import "../style/Footer.css";

function Footer() {
  return (
    <footer className="App-footer">
      <p>© 2025 Michelangelo Javier. All Rights Reserved.</p>
      <a
        className="Footer-link"
        href="https://example.com/privacy"
        target="_blank"
        rel="noopener noreferrer"
      >
        Privacy Policy
      </a>
    </footer>
  );
}

export default Footer;
