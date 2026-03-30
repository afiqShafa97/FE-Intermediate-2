import { useState, useEffect } from 'react';
import chillLogo from '/src/assets/chill-logo.png';
import GoogleButton from '/src/components/atoms/GoogleButton';
import '/src/style.css';

const Form = ({
  title,
  subtitle,
  submitLabel,
  googleLabel,
  footer,
  showConfirmPassword = false,
  onSubmit,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    document.body.classList.add('auth-page');

    return () => {
      document.body.classList.remove('auth-page');
    };
  }, []);

  const handleSubmit = () => {
    onSubmit({ username, password, confirmPassword });
  };

  return (
    <form className="container" onSubmit={(e) => e.preventDefault()}>
      <div className="screen">
        <div className="screen_title">
          <img src={chillLogo} alt="CHILL icon" className="chill-icon" />
        </div>
        <h2 id="subtitle1">{title}</h2>
        <p id="subtitle2">{subtitle}</p>
        <div className="screen_form">
          <div className="form_group">
            <label htmlFor="username" className="form_label">Username</label>
            <input type="text" id="username" className="form_input" placeholder="Masukkan username"
              value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="form_group">
            <label htmlFor="password" className="form_label">Kata Sandi</label>
            <input type="password" id="password" className="form_input" placeholder="Masukkan kata sandi"
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {showConfirmPassword && (
            <div className="form_group">
              <label htmlFor="confirmPassword" className="form_label">Konfirmasi Kata Sandi</label>
              <input type="password" id="confirmPassword" className="form_input" placeholder="Masukkan konfirmasi kata sandi"
                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
          )}

          <p className="form_text">{footer}</p>

          <button className="form_button" type="button" onClick={handleSubmit}>{submitLabel}</button>
          <p className="atau">Atau</p>
          <GoogleButton text={googleLabel} />
        </div>
      </div>
    </form>
  );
};

export default Form;
