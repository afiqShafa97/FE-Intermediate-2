import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

import NavBar from '../organisms/NavBar'
import { useAuthStore } from '../../stores/authStore'
import '/src/style.css'

const ProfileLayout = () => {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const changePassword = useAuthStore((state) => state.changePassword)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/')
    }
  }, [user, navigate])

  useEffect(() => {
    document.body.classList.add('auth-page')

    return () => {
      document.body.classList.remove('auth-page')
    }
  }, [])

  const handleChangePassword = () => {
    const result = changePassword({ newPassword, confirmPassword })

    if (!result.success) {
      alert(result.message)
      return
    }

    alert('Kata sandi berhasil diperbarui!')
    navigate('/home')
  }

  return (
    <>
      <NavBar />
      <div className="container">
        <h2 className="profile-title">Profil</h2>
        {user && <p className="profile-info"><strong>Username:</strong> {user.username}</p>}
        <div className="form_group">
          <label htmlFor="newPassword">Kata Sandi Baru</label>
          <input
            id="newPassword"
            className="form_input"
            type="password"
            placeholder="Masukkan kata sandi baru"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
          />
        </div>
        <div className="form_group">
          <label htmlFor="confirmPassword">Konfirmasi Kata Sandi</label>
          <input
            id="confirmPassword"
            className="form_input"
            type="password"
            placeholder="Konfirmasi kata sandi baru"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>
        <button className="form_button" type="button" onClick={handleChangePassword}>
          Ubah Kata Sandi
        </button>
      </div>
    </>
  )
}

export default ProfileLayout
