import { Link } from "react-router-dom";

type IntroducaoProps = {
  mostrarVoltar?: boolean;
  mostrarPaginaInicial?: boolean;
};


function Introducao({
  mostrarVoltar = false,
  mostrarPaginaInicial = false,
}: IntroducaoProps) {
  return (
    <section className="introducao">
      {mostrarVoltar && (
        <Link to="/cantina" className="botao-voltar">
          ← Voltar
        </Link>
      )}

      {mostrarPaginaInicial && (
        <Link to="/" className="botao-voltar">
          ← Página inicial
        </Link>
      )}

      <div>
        <span className="etiqueta">PAINEL DE CONTROLE</span>
        <h1>Visão geral</h1>
        <p>Gerencie os pedidos e acompanhe o funcionamento da cantina.</p>
      </div>
    </section>
  );
}


export default Introducao;