import GoogleLogo from '/src/assets/google-logo.png'

interface GoogleButtonProps {
  text?: string
  onClick?: () => void
}

function GoogleButton({ text = 'Masuk dengan Google', onClick }: GoogleButtonProps) {
  return (
    <button className="google-button" type="button" onClick={onClick}>
      <img src={GoogleLogo} alt="Google icon" className="google-icon" />
      {text}
    </button>
  )
}

export default GoogleButton
