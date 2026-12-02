
interface ResumoProps {
  totalProdutos: number;
  totalPedidos: number;
}

function Resumo({ totalProdutos, totalPedidos }: ResumoProps) {
  return (
    <section className="resumo">
      <div className="resumo-cartao">
        <span className="resumo-icone">▤</span>
        <div>
          <p>Produtos cadastrados</p>
          <strong>{totalProdutos}</strong>
        </div>
      </div>

      <div className="resumo-cartao">
        <span className="resumo-icone">＋</span>
        <div>
          <p>Pedidos</p>
          <strong>{totalPedidos}</strong>
        </div>
      </div>
    </section>
  );
}

export default Resumo;
