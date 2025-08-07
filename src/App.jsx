import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import AppRoutes from './routes/AppRoutes';
import { ProvedorTarefas } from './contexts/TaskContext';
import { ProvedorUsuario } from './contexts/UsuarioContext';
import './styles/global.css';

function App() {
  return (
    <ProvedorUsuario>
      <ProvedorTarefas>
        <BrowserRouter>
          <div className="App">
            <Header />
            <AppRoutes />
          </div>
        </BrowserRouter>
      </ProvedorTarefas>
    </ProvedorUsuario>
  );
}

export default App;
