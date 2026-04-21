import { Link, useNavigate } from 'react-router'

import Form from '../components/layouts/Form'
import { useAuthStore } from '../stores/authStore'
import type { RegisterPayload } from '../types/auth'

export const Register = () => {
  const navigate = useNavigate()
  const register = useAuthStore((state) => state.register)

  const handleRegister = ({ username, password, confirmPassword }: RegisterPayload) => {
    const result = register({ username, password, confirmPassword })

    if (!result.success) {
      alert(result.message)
      return
    }

    navigate('/')
  }

  return (
    <Form
      title="Daftar"
      subtitle="Selamat datang!"
      submitLabel="Daftar"
      googleLabel="Daftar dengan Google"
      showConfirmPassword
      onSubmit={handleRegister}
      footer={
        <>
          Sudah punya akun? <Link to="/" className="form_link2">Masuk</Link>
        </>
      }
    />
  )
}

export default Register
