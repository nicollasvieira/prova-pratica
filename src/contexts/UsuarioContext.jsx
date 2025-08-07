import { createContext, useContext, useState } from 'react';

const ContextoUsuario = createContext();

export function ProvedorUsuario({ children }) {
  const [dadosUsuario, setDadosUsuario] = useState(() => {
    const usuarioSalvo = localStorage.getItem('dadosUsuario');
    return usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
  });

  const fazerLogin = (nome, senha) => {
    const dados = {
      nome,
      senha,
      dataLogin: new Date().toLocaleDateString(),
      horaLogin: new Date().toLocaleTimeString()
    };
    setDadosUsuario(dados);
    localStorage.setItem('dadosUsuario', JSON.stringify(dados));
  };

  const fazerLogout = () => {
    setDadosUsuario(null);
    localStorage.removeItem('dadosUsuario');
  };

  return (
    <ContextoUsuario.Provider value={{
      dadosUsuario,
      fazerLogin,
      fazerLogout
    }}>
      {children}
    </ContextoUsuario.Provider>
  );
}

export function usarUsuario() {
  const contexto = useContext(ContextoUsuario);
  if (!contexto) {
    throw new Error('usarUsuario deve ser usado dentro de um ProvedorUsuario');
  }
  return contexto;
}
