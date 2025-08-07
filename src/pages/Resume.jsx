import React from "react";

const Resume = () => {
  return (
    <section id="resume" className="Page-section">
      <h2>Resume</h2>
      <h3>Education</h3>
      <p>
        B.S. in Computer Systems — NYC College of Technology (Expected 2026)
      </p>
      <p>
        A.A.S in Computer Information Systems — Borough of Manhattnen Community
        College <br /> - (Graduated 2025 w/ Honors - GPA 3.8)
      </p>

      <h3>Experience</h3>
      <p>
        Brooklyn Navy Yard Internship — Software Developer Intern (Fall 2025)
      </p>
      <p>
        New York City Tech Talent Pipeline Internship — Software Developer
        Summer Bootcamp Resident (Summer 2025)
      </p>

      <h3>Certifications</h3>
      <ul>
        <li>Google Cybersecurity Certificate</li>
        <li>CompTIA Security+ (in progress)</li>
      </ul>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="App-link"
      >
        Download Resume
      </a>
    </section>
  );
};

export default Resume;
