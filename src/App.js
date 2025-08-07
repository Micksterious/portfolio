import "./App.css";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <NavBar />

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <header className="App-header">
        <h1>
          Hello World!, <br /> I'm Michelangelo Javier
        </h1>
        <h2>
          Full-Stack Software Developer | Lifelong Learner | Cyber-Security
          Enthusiast
        </h2>
        <p>
          I love building sucure, user-focused and friendly web apps - and I'm
          Enthusic about learning aboutt etchical hacking, digital forensics,
          and secure systems.
        </p>
      </header>
      <Footer />
    </div>
  );
}

export default App;
