import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import Form from '../components/layouts/form';

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('isAuthenticated') === 'true') {
      navigate('/home');
    }
  }, [navigate]);

  const handleLogin = ({ username, password }) => {
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (storedUser && storedUser.username === username && storedUser.password === password) {
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/home');
      return;
    }

    alert('Username atau kata sandi salah.');
  };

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
  );
}

export default Login
