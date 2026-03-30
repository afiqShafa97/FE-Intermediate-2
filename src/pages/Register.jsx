import { Link, useNavigate } from 'react-router';
import Form from '../components/layouts/form';

export const Register = () => {
  const navigate = useNavigate();

  const isValidPassword = (password) => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleRegister = ({ username, password, confirmPassword }) => {
    if (!username || !password || !confirmPassword) {
      alert('Semua kolom harus diisi.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    if (!isValidPassword(password)) {
      alert('Kata sandi harus minimal 8 karakter, mengandung huruf besar, angka, dan simbol.');
      return;
    }

    localStorage.setItem('user', JSON.stringify({ username, password }));
    navigate('/');
  };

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
  );
}

export default Register 
