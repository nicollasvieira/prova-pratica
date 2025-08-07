import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usarUsuario } from '../contexts/UsuarioContext';

function Login() {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const navegar = useNavigate();
  const { dadosUsuario, fazerLogin, fazerLogout } = usarUsuario();

  const aoEnviar = (e) => {
    e.preventDefault();
    
    if (nome.trim() === '' || senha.trim() === '') {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    // Faz o login
    fazerLogin(nome, senha);
    alert(`Bem-vindo, ${nome}!`);
    navegar('/');
  };

  const aoSair = () => {
    fazerLogout();
    navegar('/login');
  };

  if (dadosUsuario) {
    return (
      <div className="container">
        <h1>Login</h1>
        <div className="profile-card">
          <h2>Você está logado!</h2>
          <p>Bem-vindo, {dadosUsuario.nome}!</p>
          <button onClick={aoSair} style={{ marginTop: '20px' }}>
            Fazer Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Login</h1>
      
      <form className="form" onSubmit={aoEnviar}>
        <div>
          <label htmlFor="nome">Nome:</label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome"
            required
          />
        </div>
        
        <div>
          <label htmlFor="senha">Senha:</label>
          <input
            type="password"
            id="senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Digite sua senha"
            required
          />
        </div>
        
        <button type="submit">Entrar</button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
        Dica: Use qualquer usuário e senha para fazer login
      </p>
    </div>
  );
}

export default Login;
