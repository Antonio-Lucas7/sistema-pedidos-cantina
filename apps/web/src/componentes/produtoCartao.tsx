
import type { Item } from "@cantina/tipos";
import { formatarPreco } from "../utilitarios/formatarPreco";

// Dados necessários para exibir um produto.
type ProdutoCartaoProps = {
  item: Item;
};

function ProdutoCartao({ item }: ProdutoCartaoProps) {
  return (
    <article className="produto-cartao">
      <div className="produto-icone">▦</div>

      <div className="produto-informacoes">
        <h3>{item.nome}</h3>
        <span>Disponível no cardápio</span>
      </div>

      <strong className="produto-preco">
        {formatarPreco(item.preco_centavos)}
      </strong>
    </article>
  );
}

export default ProdutoCartao;
