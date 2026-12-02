
import type { PedidoDetalhado, Situacao } from "@cantina/tipos";
import { formatarPreco } from "../utilitarios/formatarPreco";

// Define os dados e a ação que o cartão recebe da página.
type PedidoCartaoProps = {
  pedido: PedidoDetalhado;
  onAvancar: (id: number) => void;
};

// Centraliza as informações de cada situação do pedido.
const etapas: Record<Situacao, { numero: number; nome: string; acao: string }> = {
  recebido: {
    numero: 1,
    nome: "Recebido",
    acao: "Iniciar preparo",
  },
  "em preparo": {
    numero: 2,
    nome: "Em preparo",
    acao: "Marcar como pronto",
  },
  pronto: {
    numero: 3,
    nome: "Pronto",
    acao: "",
  },
    cancelado: {
    numero: 0,
    nome: "Cancelado",
    acao: "",
  },
};

function PedidoCartao({ pedido, onAvancar }: PedidoCartaoProps) {
  const etapaAtual = etapas[pedido.situacao];

  return (
    <article className="pedido-cartao">
      <div className="pedido-topo">
        <span className="pedido-identificacao">
          Pedido #{pedido.id}
        </span>

        <span className={`situacao situacao-${pedido.situacao.replace(" ", "-")}`}>
          <span className="situacao-ponto"></span>
          {etapaAtual.nome}
        </span>
      </div>

      <div className="pedido-produto">
        <div>
          <span className="pedido-legenda">PRODUTO</span>
          <h3>{pedido.item_nome}</h3>
        </div>
      </div>

      <div className="pedido-detalhes">
        <div className="pedido-detalhe">
          <span>Quantidade</span>
          <strong>{pedido.quantidade} unidades</strong>
        </div>

        <div className="pedido-detalhe">
          <span>Data do pedido</span>
          <strong>{new Date(pedido.data).toLocaleString("pt-BR")}</strong>
        </div>

        <div className="pedido-detalhe pedido-valor">
          <span>Valor total</span>
          <strong>{formatarPreco(pedido.total_centavos)}</strong>
        </div>
      </div>

      <div className="pedido-progresso">
        <div className="progresso-etapa">
          <span className={etapaAtual.numero >= 1 ? "etapa-concluida" : ""}>1</span>
          <small>Recebido</small>
        </div>

        <div className={`progresso-linha ${etapaAtual.numero >= 2 ? "linha-concluida" : ""}`}></div>

        <div className="progresso-etapa">
          <span className={etapaAtual.numero >= 2 ? "etapa-concluida" : ""}>2</span>
          <small>Em preparo</small>
        </div>

        <div className={`progresso-linha ${etapaAtual.numero >= 3 ? "linha-concluida" : ""}`}></div>

        <div className="progresso-etapa">
          <span className={etapaAtual.numero >= 3 ? "etapa-concluida" : ""}>3</span>
          <small>Pronto</small>
        </div>
      </div>

      <div className="pedido-acoes">
        {etapaAtual.acao ? (
          <button
            type="button"
            className="botao-avancar"
            onClick={() => onAvancar(pedido.id)}
          >
            {etapaAtual.acao}
          </button>
        ) : (
          <span className="pedido-finalizado">Pedido finalizado</span>
        )}
      </div>
    </article>
  );
}

export default PedidoCartao;
