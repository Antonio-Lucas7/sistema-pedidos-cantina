
import type { Item } from "@cantina/tipos";
import type { FormEvent } from "react";
import { formatarPreco } from "../utilitarios/formatarPreco";

// Define os dados e as ações recebidas da página principal.
type FormularioPedidoProps = {
  itens: Item[];
  itemSelecionado: string;
  quantidade: number;
  produtoSelecionado: Item | undefined;
  totalCentavos: number;
  carregando: boolean;
  criando: boolean;
  mensagem: string;
  onItemSelecionado: (valor: string) => void;
  onQuantidadeChange: (valor: number) => void;
  onQuantidadeBlur: () => void;
  onSubmit: (evento: FormEvent<HTMLFormElement>) => void;
};

function FormularioPedido({
  itens,
  itemSelecionado,
  quantidade,
  produtoSelecionado,
  totalCentavos,
  carregando,
  criando,
  mensagem,
  onItemSelecionado,
  onQuantidadeChange,
  onQuantidadeBlur,
  onSubmit,
}: FormularioPedidoProps) {
  return (
    <form onSubmit={onSubmit} className="formulario-pedido">
      <div className="campo-pedido">
        <label htmlFor="produto">Produto</label>

        <select
          id="produto"
          value={itemSelecionado}
          onChange={(evento) => onItemSelecionado(evento.target.value)}
          disabled={carregando || criando}
        >
          <option value="">Selecione um produto</option>

          {itens.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="campo-pedido">
        <label htmlFor="quantidade">Quantidade</label>

        <input
          id="quantidade"
          type="text"
          inputMode="numeric"
          min="1"
          value={quantidade === 0 ? "" : quantidade}
          onFocus={(evento) => evento.currentTarget.select()}
          onChange={(evento) => {
            const valor = evento.target.value.replace(/\D/g, "");
            onQuantidadeChange(valor === "" ? 0 : Number(valor));
          }}
          onBlur={onQuantidadeBlur}
          disabled={criando}
        />
      </div>

      <div className="resumo-pedido">
        <div>
          <span>Preço unitário</span>
          <strong>
            {formatarPreco(produtoSelecionado?.preco_centavos ?? 0)}
          </strong>
        </div>

        <div>
          <span>Total do pedido</span>
          <strong className="total-pedido">
            {formatarPreco(totalCentavos)}
          </strong>
        </div>
      </div>

      <button
        type="submit"
        className="botao-registrar"
        disabled={criando || carregando || itens.length === 0}
      >
        {criando ? "Registrando..." : "Registrar pedido"}
      </button>

      {mensagem && <p className="mensagem">{mensagem}</p>}
    </form>
  );
}

export default FormularioPedido;
