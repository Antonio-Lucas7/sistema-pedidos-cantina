
import type { PedidoDetalhado } from "@cantina/tipos";
import PedidoCartao from "./pedidoCartao";
import { Link } from "react-router-dom";

interface ListaPedidosProps {
  mostrarMaisPedidos?: boolean;
  pedidos: PedidoDetalhado[];
  filtroSituacao: string;
  carregando: boolean;
  erro: string;
  onFiltroChange: (valor: string) => void;
  onAvancar: (id: number) => void;
}

function ListaPedidos({
  pedidos,
  filtroSituacao,
  carregando,
  erro,
  onFiltroChange,
  onAvancar,
  mostrarMaisPedidos = false,
}: ListaPedidosProps) {
  return (
    <section className="secao-pedidos">
      <div className="pedidos-cabecalho">
        <div>
          <span className="etiqueta">GERENCIAMENTO</span>
          <h2>Pedidos realizados</h2>
          <p>Acompanhe o andamento dos pedidos da cantina.</p>
        </div>

        <div className="pedidos-filtro">
          <label htmlFor="filtro-situacao">Filtrar por situação</label>
          <select
            id="filtro-situacao"
            value={filtroSituacao}
            onChange={(evento) => onFiltroChange(evento.target.value)}
          >
            <option value="">Todas as situações</option>
            <option value="recebido">Recebidos</option>
            <option value="em preparo">Em preparo</option>
            <option value="pronto">Prontos</option>
          </select>
        </div>
      </div>

      <div className="pedidos-lista-cabecalho">
        <span>Pedidos encontrados</span>
        <strong>{pedidos.length}</strong>
      </div>

      {carregando && (
        <div className="pedidos-estado">
          <p>Carregando pedidos...</p>
        </div>
      )}

      {erro && (
        <div className="pedidos-estado pedidos-estado-erro">
          <p>{erro}</p>
        </div>
      )}

      {!carregando && !erro && pedidos.length === 0 && (
        <div className="pedidos-vazio">
          <span className="pedidos-vazio-icone">▤</span>
          <h3>Nenhum pedido encontrado</h3>
          <p>
            Não existem pedidos registrados nesta situação.
            Experimente selecionar outro filtro.
          </p>
        </div>
      )}

      {!carregando && !erro && pedidos.length > 0 && (
        <div className="lista-pedidos">
          {pedidos.map((pedido) => (
            <PedidoCartao
              key={pedido.id}
              pedido={pedido}
              onAvancar={onAvancar}
            />
          ))}
        </div>
      )}
      {mostrarMaisPedidos && (
        <div className="ver-mais-pedidos">
          <Link to="/pedidos">Mais Pedidos</Link>
        </div>
      )}
    </section>
  );
}

export default ListaPedidos;
