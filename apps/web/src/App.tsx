import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Inicio from "./paginas/inicio";
import Cantina from "./paginas/cantina";
import Pedidos from "./paginas/pedidos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/cantina" element={<Cantina />} />
        <Route path="/pedidos" element={<Pedidos />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;