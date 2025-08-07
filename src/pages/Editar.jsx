import { useState } from 'react';
import ItemTarefa from '../components/TaskItem';
import { usarTarefas } from '../contexts/TaskContext';

function Editar() {
  const { tarefas, excluirTarefa, marcarComoConcluida, atualizarTarefa } = usarTarefas();
  const [tarefaEditando, setTarefaEditando] = useState(null);
  const [tituloEditando, setTituloEditando] = useState('');
  const [descricaoEditando, setDescricaoEditando] = useState('');

  const aoEditar = (tarefa) => {
    setTarefaEditando(tarefa);
    setTituloEditando(tarefa.titulo);
    setDescricaoEditando(tarefa.descricao);
  };

  const aoSalvar = () => {
    if (tituloEditando.trim() === '') {
      alert('Por favor, insira um título para a tarefa.');
      return;
    }

    atualizarTarefa(tarefaEditando.id, tituloEditando, descricaoEditando);

    setTarefaEditando(null);
    setTituloEditando('');
    setDescricaoEditando('');
  };

  const aoCancelar = () => {
    setTarefaEditando(null);
    setTituloEditando('');
    setDescricaoEditando('');
  };

  const aoExcluir = (id) => {
    excluirTarefa(id);
  };

  const aoMarcarConcluida = (id) => {
    marcarComoConcluida(id);
  };

  return (
    <div className="container">
      <h1>Editar Tarefas</h1>
      
      {tarefaEditando && (
        <div style={{ 
          background: '#f8f9fa', 
          padding: '20px', 
          marginBottom: '20px', 
          borderRadius: '5px',
          border: '1px solid #ddd'
        }}>
          <h3>Editando: {tarefaEditando.titulo}</h3>
          <div className="form">
            <input
              type="text"
              value={tituloEditando}
              onChange={(e) => setTituloEditando(e.target.value)}
              placeholder="Título da tarefa"
            />
            <textarea
              value={descricaoEditando}
              onChange={(e) => setDescricaoEditando(e.target.value)}
              placeholder="Descrição da tarefa"
              rows="3"
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={aoSalvar}>Salvar</button>
              <button onClick={aoCancelar} style={{ backgroundColor: '#6c757d' }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      <ul className="task-list">
        {tarefas.map(tarefa => (
          <li key={tarefa.id}>
            <ItemTarefa
              tarefa={tarefa}
              aoExcluir={aoExcluir}
              aoEditar={aoEditar}
              aoMarcarConcluida={aoMarcarConcluida}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Editar;
