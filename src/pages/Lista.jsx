import { useState } from 'react';
import ItemTarefa from '../components/TaskItem';
import { usarTarefas } from '../contexts/TaskContext';

function Lista() {
  const { tarefas, excluirTarefa, marcarComoConcluida } = usarTarefas();
  const [termoBusca, setTermoBusca] = useState('');
  const [filtro, setFiltro] = useState('todas'); // todas, concluidas, pendentes

  const tarefasFiltradas = tarefas.filter(tarefa => {
    const correspondeBusca = tarefa.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
                            tarefa.descricao.toLowerCase().includes(termoBusca.toLowerCase());
    
    if (filtro === 'concluidas') return correspondeBusca && tarefa.concluida;
    if (filtro === 'pendentes') return correspondeBusca && !tarefa.concluida;
    return correspondeBusca;
  });

  const aoExcluir = (id) => {
    excluirTarefa(id);
  };

  const aoMarcarConcluida = (id) => {
    marcarComoConcluida(id);
  };

  const aoEditar = (tarefa) => {
    alert(`Editando: ${tarefa.titulo}`);
  };

  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar tarefas..."
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>Filtrar: </label>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="todas">Todas</option>
          <option value="pendentes">Pendentes</option>
          <option value="concluidas">Concluídas</option>
        </select>
      </div>

      <ul className="task-list">
        {tarefasFiltradas.map(tarefa => (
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

      {tarefasFiltradas.length === 0 && (
        <p>Nenhuma tarefa encontrada.</p>
      )}
    </div>
  );
}

export default Lista;
