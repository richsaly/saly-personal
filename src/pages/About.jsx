
import './About.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (

    <>
    <Navbar />
    <main className="about-page">
      <section className="about-hero">
        <p className="about-eyebrow">GET TO KNOW ME</p>

        <h1>
          More than code.
          <span> A purpose-driven engineer.</span>
        </h1>

        <p className="about-intro">
          I'm Salvation C. Maduka, a certified Frontend Developer,
          IT support professional, project manager, and tech mentor
          passionate about building technology that solves real
          problems.
        </p>
      </section>

      <section className="about-content">
        <article className="about-card">
          <h2>My Story</h2>
          <p>
            My journey in technology is driven by curiosity,
            continuous learning, and the desire to make life simpler
            through digital solutions.
          </p>
          <p>
            With experience in frontend development, IT support,
            and project management, I combine technical skills
            with practical problem-solving and strategic thinking.
            I also enjoy mentoring aspiring developers and helping
            them grow in the tech ecosystem.
          </p>
        </article>

        <article className="about-card">
          <h2>My Career Goals</h2>
          <p>
            I'm committed to becoming a stronger software engineer,
            expanding my knowledge of backend development and system
            architecture, and building scalable applications.
          </p>
          <p>
            My long-term vision is to build impactful technology
            solutions and grow a leading technology company that
            contributes to Africa's digital future.
          </p>
        </article>

        <article className="about-card">
          <h2>What I'm Working On</h2>
          <ul>
            <li>Strengthening my React and JavaScript skills.</li>
            <li>Learning backend development and modern application architecture.</li>
            <li>Building practical products that solve real problems.</li>
            <li>Improving my leadership, consistency, and mentorship skills.</li>
          </ul>
        </article>

        <article className="about-card about-quote">
          <h2>My Philosophy</h2>
          <p>
            "Designing and Developing Ideas That Make Life Simple."
          </p>
          <span>
            I believe meaningful technology begins with understanding
            people and the problems they need to solve.
          </span>
        </article>
      </section>

      <div className="about-back">
        <a href="/">← Back to Home</a>
      </div>
    </main>
    <Footer />
    </>
  )
}

export default About

