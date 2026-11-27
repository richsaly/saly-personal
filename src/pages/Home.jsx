
import '../App.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import profilePhoto from '../assets/profile.jpg'

function App() {
  return (
    <main className="portfolio">
      <Navbar className="portfolio-header">
        <a href="/" className="brand">
          Saly<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#hobbies">Hobbies</a>
          <a href="#contact">Contact</a>
        </nav>
      </Navbar>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="eyebrow">FRONTEND ENGINEER · TECH MENTOR . REALTY & PROP-TECH EXPERT</p>

          <h1>
            Hi, I'm <span>Salvation C. Maduka.</span>
          </h1>

          <p className="hero-description">
            I design and develop user-centered web solutions that
            solve real problems. With a background in IT support
            and project management, I turn ideas into useful digital
            experiences.
          </p>

          <div className="hero-actions">
            <a href="#about" className="button primary-button">
              DownLoad My CV
            </a>

            <a href="#contact" className="button secondary-button">
              Let's Connect
            </a>
          </div>

          <p className="time-label">
            Current time in milliseconds:
            {' '}
            <span id="user-time">{Date.now()}</span>
          </p>
        </div>

        <div className="hero-visual">
          <div className="image-decoration"></div>

          <img
  src={profilePhoto}
  alt="Salvation C. Maduka"
  className="profile-placeholder"
/>

          <div className="floating-card">
            <span className="status-dot"></span>
            Building ideas into reality
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>Technology with purpose.</h2>

        <p>
          I'm a certified Frontend Developer and Software Engineer
          passionate about creating scalable applications that
          improve people's lives. I also enjoy mentoring aspiring
          developers and helping them grow in technology.
        </p>

        <p>
          My goal is to strengthen my engineering and leadership
          skills, master modern development workflows, and build
          impactful technology solutions majoring in creating property technology solution for real estate investors and brokers across Africa.
        </p>
      </section>

      <section className="hobbies-section" id="hobbies">
        <p className="eyebrow">OUTSIDE BEING A COOL GUY</p>
        <h2>Things I enjoy</h2>

        <div className="hobby-grid">
          <article className="hobby-card">
            <span aria-hidden="true">💻</span>
            <h3>Coding</h3>
            <p>Building useful digital experiences.</p>
          </article>

          <article className="hobby-card">
            <span aria-hidden="true">📚</span>
            <h3>Reading</h3>
            <p>Learning, exploring, and growing.</p>
          </article>

          <article className="hobby-card">
            <span aria-hidden="true">📷</span>
            <h3>Photography</h3>
            <p>Capturing moments and perspectives.</p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">LET'S CONNECT</p>
        <h2>Have an idea in mind?</h2>
        <p>
          I'm open to conversations about technology, collaboration,
          mentorship, and meaningful projects.
        </p>

        <a
          className="button primary-button"
          href="mailto:salvation@example.com"
        >
          Get in Touch
        </a>
      </section>

      <Footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Salvation C. Maduka</p>
        <p>Designing and Developing Ideas That Make Life Simple.</p>
      </Footer>
    </main>
  )
}

export default App
