import { createContext, useContext, useState } from 'react';

const ContextoTarefas = createContext();

export function ProvedorTarefas({ children }) {
  const [tarefas, setTarefas] = useState([
    { id: 1, titulo: 'Estudar React', descricao: 'Aprender hooks e componentes', concluida: false },
    { id: 2, titulo: 'Fazer exercícios', descricao: 'Treino de 30 minutos', concluida: true },
    { id: 3, titulo: 'Ler livro', descricao: 'Capítulo 5 do livro de programação', concluida: false }
  ]);

  const adicionarTarefa = (titulo, descricao) => {
    const novaTarefa = {
      id: Date.now(),
      titulo,
      descricao,
      concluida: false
    };
    setTarefas([...tarefas, novaTarefa]);
  };

  const excluirTarefa = (id) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  const marcarComoConcluida = (id) => {
    setTarefas(tarefas.map(tarefa => 
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  };

  const atualizarTarefa = (id, titulo, descricao) => {
    setTarefas(tarefas.map(tarefa => 
      tarefa.id === id ? { ...tarefa, titulo, descricao } : tarefa
    ));
  };

  return (
    <ContextoTarefas.Provider value={{
      tarefas,
      adicionarTarefa,
      excluirTarefa,
      marcarComoConcluida,
      atualizarTarefa
    }}>
      {children}
    </ContextoTarefas.Provider>
  );
}

export function usarTarefas() {
  const contexto = useContext(ContextoTarefas);
  if (!contexto) {
    throw new Error('usarTarefas deve ser usado dentro de um ProvedorTarefas');
  }
  return contexto;
}
