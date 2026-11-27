function Footer() {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/richsaly',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/salvation-richie-maduka-21111b231/',
    },
    {
      name: 'X',
      url: 'https://x.com/RichieSalvation',
    },
    {
      name: 'Facebook',
      url: 'https://facebook.com/richiesalvation',
    },
    {
      name: 'Website',
      url: 'https://salvationmaduka.vercel.app',
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/2348142861009',
    },
  ]

  return (
    <footer className="portfolio-footer">
      <p>© {new Date().getFullYear()} Salvation C. Maduka</p>

      <p>
        Designing and Developing Ideas That Make Life Simple.
      </p>

      <nav className="footer-social-links" aria-label="Social media links">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit my ${social.name} profile`}
          >
            {social.name}
          </a>
        ))}
      </nav>
    </footer>
  )
}

export default Footer