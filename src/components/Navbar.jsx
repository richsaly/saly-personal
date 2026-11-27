
// import { Link } from 'react-router-dom'

// function Navbar() {
//   return (
//     <header className="portfolio-header">
//       <Link to="/" className="brand">
//         Saly<span>.</span>
//       </Link>

//       <nav aria-label="Main navigation">
//         <Link to="/">Home</Link>
//         <Link to="/about">About</Link>
//         <Link to="/#hobbies">Hobbies</Link>
//         <Link to="/contact">Contact</Link>
//       </nav>
//     </header>
//   )
// }

// export default Navbar



import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const sectionId = location.hash.slice(1)

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    }
  }, [location.pathname, location.hash])

  function handleHobbiesClick(event) {
    event.preventDefault()

    if (location.pathname === '/') {
      document.getElementById('hobbies')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    } else {
      navigate('/#hobbies')
    }
  }

  return (
    <header className="portfolio-header">
      <Link to="/" className="brand">
        Saly<span>.</span>
      </Link>

      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

        <a href="/#hobbies" onClick={handleHobbiesClick}>
          Hobbies
        </a>

        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  )
}

export default Navbar

