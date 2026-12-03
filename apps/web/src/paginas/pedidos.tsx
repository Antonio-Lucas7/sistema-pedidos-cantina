import { useEffect, useState } from "react";
import type { PedidoDetalhado } from "@cantina/tipos";

import Cabecalho from "../componentes/cabecalho";
import Introducao from "../componentes/introducao";
import ListaPedidos from "../componentes/listaPedidos";

import { listarPedidos, avancarPedido } from "../servicos/api";

import "../App.css";

function Pedidos() {
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [totalPedidos, setTotalPedidos] = useState(0);
  const [pedidos, setPedidos] = useState<PedidoDetalhado[]>([]);
  const [filtroSituacao, setFiltroSituacao] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [atualizacao, setAtualizacao] = useState(0);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let ativo = true;

    listarPedidos(filtroSituacao || undefined, pagina)
      .then((dados) => {
        if (ativo) {
          setPedidos(dados.pedidos);
          setTotalPaginas(dados.totalPaginas);
          setTotalPedidos(dados.total);
          setErro("");
        }
      })
      .catch((erro) => {
        if (ativo) {
          setErro(erro instanceof Error ? erro.message : "Erro ao carregar pedidos.");
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [filtroSituacao, atualizacao, pagina]);

  async function handleAvancarPedido(id: number) {
    try {
      setErro("");
      await avancarPedido(id);
      setAtualizacao((atual) => atual + 1);
    } catch (erro) {
      setErro(
        erro instanceof Error ? erro.message : "Não foi possível avançar o pedido.",
      );
    }
  }

  function alternarTema() {
    const novoTema = !dark;
    setDark(novoTema);

    document.documentElement.setAttribute(
      "data-theme",
      novoTema ? "dark" : "light",
    );
  }

  return (
    <div className="aplicacao">
      <Cabecalho dark={dark} onToggleTheme={alternarTema} />

      <main className="conteudo">
        <Introducao mostrarVoltar />

        <ListaPedidos
          pedidos={pedidos}
          filtroSituacao={filtroSituacao}
          carregando={carregando}
          erro={erro}
          onFiltroChange={(filtro) => {
            setFiltroSituacao(filtro);
            setPagina(1);
          }}
          onAvancar={handleAvancarPedido}
        />
        <div className="paginacao">
          <button
            type="button"
            disabled={pagina <= 1}
            onClick={() => setPagina((atual) => atual - 1)}
          >
            Anterior
          </button>

          <span>
            Página {pagina} de {Math.max(totalPaginas, 1)} · {totalPedidos} pedidos
          </span>

          <button
            type="button"
            disabled={pagina >= totalPaginas}
            onClick={() => setPagina((atual) => atual + 1)}
          >
            Próxima
          </button>
        </div>
      </main>
    </div>
  );
}

export default Pedidos;