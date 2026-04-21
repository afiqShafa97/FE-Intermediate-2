import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'

import Form from '../components/layouts/Form'
import { useAuthStore } from '../stores/authStore'
import type { LoginPayload } from '../types/auth'

const Login = () => {
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const login = useAuthStore((state) => state.login)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home')
    }
  }, [isAuthenticated, navigate])

  const handleLogin = ({ username, password }: LoginPayload) => {
    const result = login({ username, password })

    if (!result.success) {
      alert(result.message)
      return
    }

    navigate('/home')
  }

  return (
    <Form
      title="Masuk"
      subtitle="Selamat datang kembali!"
      submitLabel="Masuk"
      googleLabel="Masuk dengan Google"
      onSubmit={handleLogin}
      footer={
        <>
          Belum punya akun? <Link to="/register" className="form_link">Daftar</Link>
          <span><a href="#" className="form_right-align">Lupa kata sandi?</a></span>
        </>
      }
    />
  )
}

export default Login
