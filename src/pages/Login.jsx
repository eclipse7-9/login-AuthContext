import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // Para el popup
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    const exito = login(usuario, password);
    if (!exito) {
      setError('Credenciales inválidas');
      setTimeout(() => setError(''), 3000); // Ocultar después de 3s
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Iniciar Sesión</h2>
        <input
          className="login-input"
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        <input
          className="login-input"
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="login-btn">Entrar</button>
      </form>

      {error && <div className="error-popup">{error}</div>}
    </div>
  );
}
