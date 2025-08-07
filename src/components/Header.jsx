import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/lista">Lista</NavLink>
        <NavLink to="/novo">Nova Tarefa</NavLink>
        <NavLink to="/editar">Editar</NavLink>
        <NavLink to="/perfil">Perfil</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
    </header>
  );
}

export default Header;
