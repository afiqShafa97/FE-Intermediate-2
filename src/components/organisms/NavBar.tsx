import { Link } from 'react-router'

import ChillLogo from '/src/assets/chill-logo.png'
import ProfileNav from '/src/components/atoms/ProfileNav'
import '/src/style.css'

const Navbar = () => {
  return (
    <header>
      <nav>
        <div className="navbar">
          <ul className="links">
            <Link to="/home"><img className="logo" src={ChillLogo} width="100" alt="logo" /></Link>
            <li><Link to="/home">Beranda</Link></li>
            <li><Link to="/rating-saya">Rating Saya</Link></li>
            <li><Link to="/daftar-saya">Daftar Saya</Link></li>
          </ul>
          <ProfileNav />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
