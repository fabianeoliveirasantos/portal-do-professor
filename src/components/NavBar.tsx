import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function NavBar() {
  const { logout } = useAuth();
  const nav = useNavigate();
  const { pathname } = useLocation();

  function handleLogout() {
    logout();
    nav('/login');
  }

  return (
    <nav className="navbar">
      <div className="brand">Portal do Professor</div>
      <div className="links">
        <Link className={pathname==='/dashboard'?'active':''} to="/dashboard">Dashboard</Link>
        <Link className={pathname==='/alunos'?'active':''} to="/alunos">Alunos</Link>
        <Link className={pathname==='/turmas'?'active':''} to="/turmas">Turmas</Link>
        <Link className={pathname==='/avaliacoes'?'active':''} to="/avaliacoes">Avaliações</Link>
        <button onClick={handleLogout}>Sair</button>
      </div>
    </nav>
  );
}
