import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('professor@teste.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await login(email, password);
    if (res.ok) nav('/dashboard');
    else setError(res.message || 'Erro ao autenticar');
  }

  return (
    <div className="center">
      <div className="card">
        <h2>Portal do Professor</h2>
        <p className="muted">Faça login para entrar</p>
        <form onSubmit={handleSubmit} className="form">
          <input type="email" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} required />
          {error && <div className="error">{error}</div>}
          <button type="submit">Entrar</button>
        </form>
        <div className="hint">
          <b>Teste:</b> professor@teste.com / 123456
        </div>
      </div>
    </div>
  );
}
