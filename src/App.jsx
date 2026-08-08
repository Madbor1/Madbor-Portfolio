import "./App.css";
import profilePic from "./assets/profile.png";

function App() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "UI/UX Design",
    "Git & GitHub",
  ];

  const projects = [
    {
      title: "Heritage Plate",
      desc: "Recipe sharing platform with a modern UI.",
    },
    {
      title: "Numeric Dashboard",
      desc: "Freelance finance dashboard with analytics.",
    },
    {
      title: "Sky Mood",
      desc: "Weather app with dynamic backgrounds.",
    },
    {
      title: "PetPal",
      desc: "Pet care tracker with reminders and journal.",
    },
  ];

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Shamim.</h2>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <img src={profilePic} alt="Shamim" className="profile-img" />

        <h1>MD SHAMIM MADBOR</h1>

        <h3>Web Developer & UI/UX Designer</h3>

        <p>
          Software Engineering Student at
          <br />
          Daffodil International University
        </p>

        <div className="hero-btn">
          <button>Download CV</button>
          <button className="outline">Hire Me</button>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          Passionate React developer who enjoys building modern,
          responsive, and user-friendly websites.
          I love creating beautiful UI/UX experiences
          using React.js and JavaScript.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          {skills.map((skill) => (
            <div key={skill} className="skill">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects">
          {projects.map((project, index) => (
            <div className="card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <button>View Project</button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button>Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © {new Date().getFullYear()} MD SHAMIM MADBOR
        </p>

        <p>Built with React.js ❤️</p>
      </footer>

    </div>
  );
}

export default App;