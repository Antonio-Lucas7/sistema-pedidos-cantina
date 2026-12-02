
import { useEffect, useState } from "react";
import type { Item, NovoPedido, PedidoDetalhado } from "@cantina/tipos";

import Cabecalho from "../componentes/cabecalho";
import FormularioAtualizarPreco from "../componentes/formularioAtualizarPreco";
import FormularioPedido from "../componentes/formularioPedido";
import Introducao from "../componentes/introducao";
import ListaPedidos from "../componentes/listaPedidos";
import Resumo from "../componentes/resumo";
import SecaoCardapio from "../componentes/secaoCardapio";

import {
  listarItens,
  listarPedidos,
  criarPedido,
  avancarPedido,
  atualizarPreco,
} from "../servicos/api";

import { formatarPreco } from "../utilitarios/formatarPreco";
import { converterPrecoParaCentavos } from "../utilitarios/converterPreco";

import "../App.css";

function Cantina() {
  // Pedidos.
  const [pedidos, setPedidos] = useState<PedidoDetalhado[]>([]);
  const [filtroSituacao, setFiltroSituacao] = useState("");
  const [carregandoPedidos, setCarregandoPedidos] = useState(true);
  const [erroPedidos, setErroPedidos] = useState("");
  const [atualizacaoPedidos, setAtualizacaoPedidos] = useState(0);

  // Cardápio.
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Formulário de pedidos.
  const [itemSelecionado, setItemSelecionado] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [criando, setCriando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  // Atualização de preços.
  const [itemPrecoSelecionado, setItemPrecoSelecionado] = useState("");
  const [novoPreco, setNovoPreco] = useState("");
  const [atualizandoPreco, setAtualizandoPreco] = useState(false);
  const [mensagemPreco, setMensagemPreco] = useState("");

  // Tema.
  const [dark, setDark] = useState(false);


  // Carrega os pedidos sempre que o filtro for alterado.
  useEffect(() => {
    let ativo = true;

    listarPedidos(filtroSituacao || undefined, 1, 3)
      .then((dados) => {
        if (ativo) {
          setPedidos(dados.pedidos);
          setErroPedidos("");
        }
      })
      .catch((erro) => {
        if (ativo) {
          setErroPedidos(
            erro instanceof Error ? erro.message : "Erro ao carregar pedidos."
          );
        }
      })
      .finally(() => {
        if (ativo) setCarregandoPedidos(false);
      });

    return () => {
      ativo = false;
    };
  }, [filtroSituacao, atualizacaoPedidos]);


  async function handleAtualizarPreco(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const precoCentavos = converterPrecoParaCentavos(novoPreco);

    if (!itemPrecoSelecionado) {
      setMensagemPreco("Selecione um produto.");
      return;
    }

    if (precoCentavos <= 0) {
      setMensagemPreco("Informe um preço válido, maior que zero.");
      return;
    }

    try {
      setAtualizandoPreco(true);
      setMensagemPreco("");

      const itemAtualizado = await atualizarPreco(
        Number(itemPrecoSelecionado),
        precoCentavos,
      );

      setItens((lista) =>
        lista.map((item) =>
          item.id === itemAtualizado.id ? itemAtualizado : item,
        ),
      );

      setMensagemPreco("Preço atualizado com sucesso!");
      setNovoPreco("");
      setItemPrecoSelecionado("");
    } catch (erro) {
      setMensagemPreco(
        erro instanceof Error
          ? erro.message
          : "Não foi possível atualizar o preço.",
      );
    } finally {
      setAtualizandoPreco(false);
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

  useEffect(() => {
    let ativo = true;

    listarItens()
      .then((dados) => {
        if (ativo) {
          setItens(dados);
          setErro("");
        }
      })
      .catch((erro) => {
        if (ativo) {
          setErro(
            erro instanceof Error ? erro.message : "Erro ao carregar cardápio."
          );
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  // Avança a situação do pedido e solicita a atualização da lista.
  async function handleAvancarPedido(id: number) {
    try {
      setErroPedidos("");
      await avancarPedido(id);
      setAtualizacaoPedidos((atual) => atual + 1);
    } catch (erro) {
      setErroPedidos(
        erro instanceof Error
          ? erro.message
          : "Não foi possível avançar o pedido.",
      );
    }
  }

  const produtoSelecionado = itens.find(
    (item) => item.id === Number(itemSelecionado),
  );
  
  const totalCentavos =
    (produtoSelecionado?.preco_centavos ?? 0) * quantidade;

  async function handleCriarPedido(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensagem("");

    if (!produtoSelecionado) {
      setMensagem("Selecione um produto.");
      return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
      setMensagem("Informe uma quantidade inteira maior que zero.");
      return;
    }

    const novoPedido: NovoPedido = {
      item_id: produtoSelecionado.id,
      quantidade,
    };

    try {
      setCriando(true);

      const pedido = await criarPedido(novoPedido);

      setMensagem(
        `Pedido #${pedido.id} registrado com sucesso! Total: ${formatarPreco(pedido.total_centavos)}`,
      );
      setItemSelecionado("");
      setQuantidade(1);
      setAtualizacaoPedidos((atual) => atual + 1);
    } catch (erro) {
      setMensagem(
        erro instanceof Error
          ? erro.message
          : "Não foi possível registrar o pedido.",
      );
    } finally {
      setCriando(false);
    }
  }

  return (
    <div className="aplicacao">
      <Cabecalho
        dark={dark}
        onToggleTheme={alternarTema}
      />

      <main className="conteudo">
        <Introducao />


        <Resumo
          totalProdutos={itens.length}
          totalPedidos={pedidos.length}
        />

        <section className="secao-pedido">
          <div className="secao-cabecalho">
            <div>
              <h2>Novo pedido</h2>
              <p>Selecione um produto e informe a quantidade.</p>
            </div>
          </div>

          
          <FormularioPedido
            itens={itens}
            itemSelecionado={itemSelecionado}
            quantidade={quantidade}
            produtoSelecionado={produtoSelecionado}
            totalCentavos={totalCentavos}
            carregando={carregando}
            criando={criando}
            mensagem={mensagem}
            onItemSelecionado={(valor) => {
              setItemSelecionado(valor);
              setMensagem("");
            }}
            onQuantidadeChange={(valor) => {
              setQuantidade(valor);
              setMensagem("");
            }}
            onQuantidadeBlur={() => {
              if (quantidade > 0) {
                setQuantidade(Math.floor(quantidade));
              }
            }}
            onSubmit={handleCriarPedido}
          />
        </section>

        
          <ListaPedidos
            pedidos={pedidos}
            filtroSituacao={filtroSituacao}
            carregando={carregandoPedidos}
            erro={erroPedidos}
            onFiltroChange={setFiltroSituacao}
            onAvancar={handleAvancarPedido}
          />

          <div className="ver-mais-pedidos">
            <button
              type="button"
              onClick={() => window.location.href = "/pedidos"}
            >
              Mais Pedidos
            </button>
          </div>

        <section className="secao-pedido">
          <div className="secao-cabecalho">
            <div>
              <h2>Alterar preço</h2>
              <p>Atualize o valor dos produtos disponíveis na cantina.</p>
            </div>
          </div>

          
          <FormularioAtualizarPreco
            itens={itens}
            itemSelecionado={itemPrecoSelecionado}
            novoPreco={novoPreco}
            carregando={carregando}
            atualizandoPreco={atualizandoPreco}
            mensagem={mensagemPreco}
            onItemSelecionado={(valor) => {
              setItemPrecoSelecionado(valor);
              setMensagemPreco("");
            }}
            onNovoPrecoChange={(valor) => {
              setNovoPreco(valor);
              setMensagemPreco("");
            }}
            onSubmit={handleAtualizarPreco}
          />
        </section>


        <SecaoCardapio
          itens={itens}
          carregando={carregando}
          erro={erro}
        />
      </main>
    </div>
  );
}

export default Cantina;
