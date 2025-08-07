function Home() {
  return (
    <div className="container">
      <h1>Bem-vindo ao Gerenciador de Tarefas</h1>
      <p>Esta é uma aplicação simples para gerenciar suas tarefas diárias.</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Funcionalidades:</h2>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li>Visualizar lista de tarefas</li>
          <li>Adicionar novas tarefas</li>
          <li>Editar tarefas existentes</li>
          <li>Marcar tarefas como concluídas</li>
          <li>Excluir tarefas</li>
          <li>Buscar tarefas</li>
        </ul>
      </div>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Como usar:</h2>
        <p>Use o menu de navegação acima para acessar as diferentes funcionalidades da aplicação.</p>
      </div>
    </div>
  );
}

export default Home;
