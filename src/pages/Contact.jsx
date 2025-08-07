import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="Page-section">
      <h2>Contact Me</h2>
      <p>
        Email:{" "}
        <a href="mailto:michelangelo@example.com">michelangelo@example.com</a>
      </p>
      <p>
        LinkedIn:{" "}
        <a
          href="https://linkedin.com/in/michelangelo-javier-b19368278/"
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/michelangelo-javier
        </a>
      </p>
      <p>
        GitHub:{" "}
        <a
          href="https://github.com/Micksterious"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/Micksterious
        </a>
      </p>
    </section>
  );
};

export default Contact;
