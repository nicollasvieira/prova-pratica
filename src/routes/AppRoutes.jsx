import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Lista from '../pages/Lista';
import NovaTarefa from '../pages/NovaTarefa';
import Editar from '../pages/Editar';
import Perfil from '../pages/Perfil';
import Login from '../pages/Login';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lista" element={<Lista />} />
      <Route path="/novo" element={<NovaTarefa />} />
      <Route path="/editar" element={<Editar />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default AppRoutes;
