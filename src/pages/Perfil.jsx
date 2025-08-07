import { useNavigate } from 'react-router-dom';
import { usarUsuario } from '../contexts/UsuarioContext';

function Perfil() {
  const { dadosUsuario } = usarUsuario();
  const navegar = useNavigate();

  if (!dadosUsuario) {
    return (
      <div className="container">
        <h1>Perfil</h1>
        <p>Você precisa fazer login para ver seu perfil.</p>
        <button 
          onClick={() => navegar('/login')}
          style={{ marginTop: '20px' }}
        >
          Ir para Login
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Perfil do Usuário</h1>
      
      <div className="profile-card">
        <h2>Informações Pessoais</h2>
        <div className="profile-info">
          <p><strong>Nome:</strong> {dadosUsuario.nome}</p>
          <p><strong>Data do Login:</strong> {dadosUsuario.dataLogin}</p>
          <p><strong>Hora do Login:</strong> {dadosUsuario.horaLogin}</p>
        </div>
      </div>
    </div>
  );
}

export default Perfil;
