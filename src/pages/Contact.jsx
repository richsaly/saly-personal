
// import { useState } from 'react'
// import './Contact.css'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'

// function Contact() {
//   const [submitted, setSubmitted] = useState(false)

//   function handleSubmit(event) {
//     event.preventDefault()
//     setSubmitted(true)
//   }

//   return (

//     <>
//     <Navbar />
//     <main className="contact-page">
//       <section className="contact-hero">
//         <p className="contact-eyebrow">LET'S CONNECT</p>

//         <h1>
//           Have an idea?
//           <span> Let's make it happen.</span>
//         </h1>

//         <p>
//           Whether you're interested in technology, collaboration,
//           mentorship, or a meaningful project, I'd be happy to hear
//           from you.
//         </p>
//       </section>

//       <section className="contact-layout">
//         <div className="contact-info">
//           <h2>Let's start a conversation.</h2>

//           <p>
//             Share what you're working on, the challenge you're trying
//             to solve, or how you'd like us to collaborate.
//           </p>

//           <div className="contact-detail">
//             <span className="contact-icon" aria-hidden="true">
//               ✉
//             </span>
//             <div>
//               <h3>Email</h3>
//               <p>Use the contact form to get started.</p>
//             </div>
//           </div>

//           <div className="contact-detail">
//             <span className="contact-icon" aria-hidden="true">
//               💻
//             </span>
//             <div>
//               <h3>Areas of interest</h3>
//               <p>
//                 Software development, prop-tech, IT solutions,
//                 project management, and tech mentorship.
//               </p>
//             </div>
//           </div>

//           <div className="contact-note">
//             <strong>My approach</strong>
//             <p>
//               I believe great collaborations begin with clear
//               communication, shared goals, and a willingness to
//               solve real problems.
//             </p>
//           </div>
//         </div>

//         <div className="contact-form-card">
//           <h2>Send me a message</h2>
//           <p className="contact-form-intro">
//             Fill in the details below.
//           </p>

//           {submitted && (
//             <div className="form-notice" role="status">
//               Your form passed the browser's required-field
//               validation. Message delivery is not enabled yet,
//               so your message has not been sent.
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>
//             <div className="form-field">
//               <label htmlFor="contact-name">Full name</label>
//               <input
//                 id="contact-name"
//                 name="name"
//                 type="text"
//                 placeholder="Enter your full name"
//                 autoComplete="name"
//                 required
//               />
//             </div>

//             <div className="form-field">
//               <label htmlFor="contact-email">Email address</label>
//               <input
//                 id="contact-email"
//                 name="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 autoComplete="email"
//                 required
//               />
//             </div>

//             <div className="form-field">
//               <label htmlFor="contact-phone">
//                 Phone number <span>(optional)</span>
//               </label>
//               <input
//                 id="contact-phone"
//                 name="phone"
//                 type="tel"
//                 placeholder="Enter your phone number"
//                 autoComplete="tel"
//               />
//             </div>

//             <div className="form-field">
//               <label htmlFor="contact-message">Your message</label>
//               <textarea
//                 id="contact-message"
//                 name="message"
//                 rows="6"
//                 minLength="10"
//                 placeholder="Tell me a little about your idea..."
//                 required
//               />
//               <small>Please write at least 10 characters.</small>
//             </div>

//             <button className="contact-submit" type="submit">
//               Submit Message <span aria-hidden="true">→</span>
//             </button>
//           </form>
//         </div>
//       </section>

//       <div className="contact-back">
//         <a href="/">← Back to Home</a>
//       </div>
//     </main>
//     <Footer />
//     </>
//   )
// }

// export default Contact




// NEW FILE UPDATED

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contact() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    setStatus('sending')

    const formData = new FormData(form)

    const templateParams = {
      full_name: formData.get('full_name'),
      email: formData.get('email'),
      phone: formData.get('phone') || 'Not provided',
      message: formData.get('message'),
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setStatus('success')
      form.reset()
    } catch (error) {
      console.error('EmailJS submission failed:', error)
      setStatus('error')
    }
  }

  return (
    <>
      <Navbar />

      <main className="contact-page">
        <section className="contact-hero">
          <p className="contact-eyebrow">LET'S CONNECT</p>

          <h1>
            Have an idea?
            <span> Let's make it happen.</span>
          </h1>

          <p>
            Whether you're interested in technology, collaboration,
            mentorship, or a meaningful project, I'd be happy to hear
            from you.
          </p>
        </section>

        <section className="contact-layout">
          <div className="contact-info">
            <h2>Let's start a conversation.</h2>

            <p>
              Share what you're working on, the challenge you're trying
              to solve, or how you'd like us to collaborate.
            </p>

            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                ✉
              </span>
              <div>
                <h3>Email</h3>
                <p>Use the contact form to get started.</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                💻
              </span>
              <div>
                <h3>Areas of interest</h3>
                <p>
                  Software development, prop-tech, IT solutions,
                  project management, and tech mentorship.
                </p>
              </div>
            </div>

            <div className="contact-note">
              <strong>My approach</strong>
              <p>
                I believe great collaborations begin with clear
                communication, shared goals, and a willingness to
                solve real problems.
              </p>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send me a message</h2>

            <p className="contact-form-intro">
              Fill in the details below.
            </p>

            {status === 'success' && (
              <div className="form-notice" role="status">
                Thank you for reaching out! Your message has been
                submitted successfully. I'll get back to you as soon
                as possible.
              </div>
            )}

            {status === 'error' && (
              <div className="form-notice" role="alert">
                Sorry, your message could not be sent. Please try
                again in a moment. If the problem continues, contact
                me through WhatsApp.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Full name</label>
                <input
                  id="contact-name"
                  name="full_name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  disabled={status === 'sending'}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  disabled={status === 'sending'}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">
                  Phone number <span>(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  disabled={status === 'sending'}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  minLength="10"
                  placeholder="Tell me a little about your idea..."
                  required
                  disabled={status === 'sending'}
                />
                <small>Please write at least 10 characters.</small>
              </div>

              <button
                className="contact-submit"
                type="submit"
                disabled={status === 'sending'}
              >
                {status === 'sending'
                  ? 'Sending Message...'
                  : 'Submit Message'}
                {status !== 'sending' && (
                  <span aria-hidden="true"> →</span>
                )}
              </button>
            </form>
          </div>
        </section>

        <div className="contact-back">
          <a href="/">← Back to Home</a>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Contact