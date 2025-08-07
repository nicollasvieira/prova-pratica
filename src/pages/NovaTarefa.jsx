import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usarTarefas } from '../contexts/TaskContext';

function NovaTarefa() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const navegar = useNavigate();
  const { adicionarTarefa } = usarTarefas();

  const aoEnviar = (e) => {
    e.preventDefault();
    
    if (titulo.trim() === '') {
      alert('Por favor, insira um título para a tarefa.');
      return;
    }

    // Adiciona a tarefa
    adicionarTarefa(titulo, descricao);
    
    // Limpa os campos
    setTitulo('');
    setDescricao('');
    
    // Vai para a lista
    navegar('/lista');
  };

  return (
    <div className="container">
      <h1>Nova Tarefa</h1>
      
      <form className="form" onSubmit={aoEnviar}>
        <div>
          <label htmlFor="titulo">Título:</label>
          <input
            type="text"
            id="titulo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Digite o título da tarefa"
            required
          />
        </div>
        
        <div>
          <label htmlFor="descricao">Descrição:</label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Digite a descrição da tarefa"
            rows="4"
          />
        </div>
        
        <button type="submit">Criar Tarefa</button>
      </form>
    </div>
  );
}

export default NovaTarefa;
