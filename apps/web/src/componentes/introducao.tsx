
import { Link } from "react-router-dom";

function Introducao() {
  return (
    <section className="introducao">
      <Link to="/" className="botao-voltar">
        ← Voltar para a página inicial
      </Link>

      <div>
        <span className="etiqueta">PAINEL DE CONTROLE</span>
        <h1>Visão geral</h1>
        <p>Gerencie os pedidos e acompanhe o funcionamento da cantina.</p>
      </div>
    </section>
  );
}

export default Introducao;
