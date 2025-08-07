function ItemTarefa({ tarefa, aoExcluir, aoEditar, aoMarcarConcluida }) {
  return (
    <div className={`task-item ${tarefa.concluida ? 'completed' : ''}`}>
      <h3>{tarefa.titulo}</h3>
      <p>{tarefa.descricao}</p>
      <div className="task-actions">
        <button 
          className="btn btn-complete" 
          onClick={() => aoMarcarConcluida(tarefa.id)}
        >
          {tarefa.concluida ? 'Desfazer' : 'Concluir'}
        </button>
        <button 
          className="btn btn-edit" 
          onClick={() => aoEditar(tarefa)}
        >
          Editar
        </button>
        <button 
          className="btn btn-delete" 
          onClick={() => aoExcluir(tarefa.id)}
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default ItemTarefa;
