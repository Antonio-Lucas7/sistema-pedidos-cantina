
import type { Item } from "@cantina/tipos";
import ProdutoCartao from "./produtoCartao";

interface SecaoCardapioProps {
  itens: Item[];
  carregando: boolean;
  erro: string;
}

function SecaoCardapio({ itens, carregando, erro }: SecaoCardapioProps) {
  return (
    <section className="secao-cardapio">
      <div className="secao-cabecalho">
        <div>
          <h2>Cardápio</h2>
          <p>Produtos disponíveis para novos pedidos.</p>
        </div>

        <span className="contador">{itens.length} produtos</span>
      </div>

      {carregando && <p className="mensagem">Carregando cardápio...</p>}

      {erro && <p className="mensagem mensagem-erro">{erro}</p>}

      {!carregando && !erro && (
        <div className="grade-produtos">
          {itens.map((item) => (
            <ProdutoCartao key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default SecaoCardapio;
