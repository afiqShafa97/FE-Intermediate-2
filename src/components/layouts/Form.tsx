import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import chillLogo from '/src/assets/chill-logo.png'
import GoogleButton from '/src/components/atoms/GoogleButton'
import type { LoginPayload, RegisterPayload } from '/src/types/auth'
import '/src/style.css'

interface FormProps {
  title: string
  subtitle: string
  submitLabel: string
  googleLabel: string
  footer: ReactNode
  showConfirmPassword?: boolean
  onSubmit: (payload: LoginPayload | RegisterPayload) => void
}

const Form = ({
  title,
  subtitle,
  submitLabel,
  googleLabel,
  footer,
  showConfirmPassword = false,
  onSubmit,
}: FormProps) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  useEffect(() => {
    document.body.classList.add('auth-page')

    return () => {
      document.body.classList.remove('auth-page')
    }
  }, [])

  const handleSubmit = () => {
    onSubmit({ username, password, confirmPassword })
  }

  return (
    <form className="container" onSubmit={(event) => event.preventDefault()}>
      <div className="screen">
        <div className="screen_title">
          <img src={chillLogo} alt="CHILL icon" className="chill-icon" />
        </div>
        <h2 id="subtitle1">{title}</h2>
        <p id="subtitle2">{subtitle}</p>
        <div className="screen_form">
          <div className="form_group">
            <label htmlFor="username" className="form_label">Username</label>
            <input
              type="text"
              id="username"
              className="form_input"
              placeholder="Masukkan username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
          <div className="form_group">
            <label htmlFor="password" className="form_label">Kata Sandi</label>
            <input
              type="password"
              id="password"
              className="form_input"
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {showConfirmPassword && (
            <div className="form_group">
              <label htmlFor="confirmPassword" className="form_label">Konfirmasi Kata Sandi</label>
              <input
                type="password"
                id="confirmPassword"
                className="form_input"
                placeholder="Masukkan konfirmasi kata sandi"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </div>
          )}

          <p className="form_text">{footer}</p>

          <button className="form_button" type="button" onClick={handleSubmit}>{submitLabel}</button>
          <p className="atau">Atau</p>
          <GoogleButton text={googleLabel} />
        </div>
      </div>
    </form>
  )
}

export default Form
