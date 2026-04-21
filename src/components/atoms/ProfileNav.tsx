import { useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import Profile from '/src/assets/pp.png'
import { useAuthStore } from '../../stores/authStore'
import '/src/style.css'

const ProfileNav = () => {
  const [isDropdownOpen, setDropdownOpen] = useState(false)
  const navigate = useNavigate()
  const logout = useAuthStore((state) => state.logout)

  const toggleDropdown = () => {
    setDropdownOpen((currentState) => !currentState)
  }

  const handleLogout = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    logout()
    navigate('/')
  }

  return (
    <div className="profile-container" onClick={toggleDropdown}>
      <img className="profile" src={Profile} alt="profile-pct" />
      <span className="arrow">&#9662;</span>

      {isDropdownOpen && (
        <div className="profile-dropdown">
          <Link to="/profile" className="dropdown-item">Profil Saya</Link>
          <Link to="/premium" className="dropdown-item">Subscription</Link>
          <button type="button" onClick={handleLogout} className="dropdown-item">Keluar</button>
        </div>
      )}
    </div>
  )
}

export default ProfileNav
