
import type { Item } from "@cantina/tipos";
import type { FormEvent } from "react";
import { formatarPreco } from "../utilitarios/formatarPreco";

// Define os dados e ações recebidos da página principal.
type FormularioAtualizarPrecoProps = {
  itens: Item[];
  itemSelecionado: string;
  novoPreco: string;
  carregando: boolean;
  atualizandoPreco: boolean;
  mensagem: string;
  onItemSelecionado: (valor: string) => void;
  onNovoPrecoChange: (valor: string) => void;
  onSubmit: (evento: FormEvent<HTMLFormElement>) => void;
};

function FormularioAtualizarPreco({
  itens,
  itemSelecionado,
  novoPreco,
  carregando,
  atualizandoPreco,
  mensagem,
  onItemSelecionado,
  onNovoPrecoChange,
  onSubmit,
}: FormularioAtualizarPrecoProps) {
  return (
    <form onSubmit={onSubmit} className="formulario-pedido">
      <div className="campo-pedido">
        <label htmlFor="produto-preco">Produto</label>

        <select
          id="produto-preco"
          value={itemSelecionado}
          onChange={(evento) => onItemSelecionado(evento.target.value)}
          disabled={atualizandoPreco || carregando}
        >
          <option value="">Selecione um produto</option>

          {itens.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nome} — {formatarPreco(item.preco_centavos)}
            </option>
          ))}
        </select>
      </div>

      <div className="campo-pedido">
        <label htmlFor="novo-preco">Novo preço (R$)</label>

        <input
          id="novo-preco"
          type="text"
          inputMode="decimal"
          placeholder="Ex.: 8,50"
          value={novoPreco}
          onChange={(evento) => {
            const valor = evento.target.value.replace(/[^\d,.]/g, "");
            const separadores = valor.match(/[,.]/g) || [];
                    
            if (separadores.length <= 1) {
              onNovoPrecoChange(valor);
            }
          }}
          disabled={atualizandoPreco}
        />
      </div>

      <button
        type="submit"
        className="botao-registrar"
        disabled={atualizandoPreco || carregando || itens.length === 0}
      >
        {atualizandoPreco ? "Atualizando..." : "Atualizar preço"}
      </button>

      {mensagem && <p className="mensagem">{mensagem}</p>}
    </form>
  );
}

export default FormularioAtualizarPreco;
