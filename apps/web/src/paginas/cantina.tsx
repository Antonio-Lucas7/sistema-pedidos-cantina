
import { useEffect, useState } from "react";
import type { Item, NovoPedido, PedidoDetalhado } from "@cantina/tipos";
import Cabecalho from "../componentes/cabecalho";
import { 
  listarItens, 
  listarPedidos, 
  criarPedido, 
  avancarPedido,
  atualizarPreco
} from "../servicos/api";

import "../App.css";
import { Link } from "react-router-dom";

function Cantina() {
  const [pedidos, setPedidos] = useState<PedidoDetalhado[]>([]);
  const [filtroSituacao, setFiltroSituacao] = useState("");
  const [carregandoPedidos, setCarregandoPedidos] = useState(true);
  const [erroPedidos, setErroPedidos] = useState("");

  const [dark, setDark] = useState(false);
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [itemSelecionado, setItemSelecionado] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [criando, setCriando] = useState(false);

  const [mensagem, setMensagem] = useState("");
  const [itemPrecoSelecionado, setItemPrecoSelecionado] = useState("");
  const [novoPreco, setNovoPreco] = useState("");
  const [atualizandoPreco, setAtualizandoPreco] = useState(false);
  const [mensagemPreco, setMensagemPreco] = useState("");


  async function handleAtualizarPreco(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!itemPrecoSelecionado) {
      setMensagemPreco("Selecione um produto.");
      return;
    }

    const valor = Number(novoPreco.replace(",", "."));

    if (!Number.isFinite(valor) || valor <= 0) {
      setMensagemPreco("Informe um preço válido, maior que zero.");
      return;
    }

    const precoCentavos = Math.round(valor * 100);

    try {
      setAtualizandoPreco(true);
      setMensagemPreco("");

      const itemAtualizado = await atualizarPreco(
        Number(itemPrecoSelecionado),
        precoCentavos,
      );

      setItens((listaAtual) =>
        listaAtual.map((item) =>
          item.id === itemAtualizado.id ? itemAtualizado : item,
        ),
      );

      setMensagemPreco("Preço atualizado com sucesso!");
      setNovoPreco("");
      setItemPrecoSelecionado("");
    } catch (problema) {
      setMensagemPreco(
        problema instanceof Error
          ? problema.message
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
    async function buscarItens() {
      try {
        const dados = await listarItens();
        setItens(dados);
      } catch (problema) {
        setErro(
          problema instanceof Error
            ? problema.message
            : "Não foi possível carregar o cardápio.",
        );
      } finally {
        setCarregando(false);
      }
    }

    buscarItens();
  }, []);

  useEffect(() => {
    async function buscarPedidos() {
      try {
        setCarregandoPedidos(true);
        setErroPedidos("");
      
        const dados = await listarPedidos(
          filtroSituacao || undefined,
        );
      
        setPedidos(dados);
      } catch (problema) {
        setErroPedidos(
          problema instanceof Error
            ? problema.message
            : "Não foi possível carregar os pedidos.",
        );
      } finally {
        setCarregandoPedidos(false);
      }
    }
    buscarPedidos();
  }, [filtroSituacao]);

  async function handleAvancarPedido(id: number) {
    try {
      setErroPedidos("");

      await avancarPedido(id);

      const dados = await listarPedidos(
        filtroSituacao || undefined,
      );

      setPedidos(dados);
    } catch (problema) {
      setErroPedidos(
        problema instanceof Error
          ? problema.message
          : "Não foi possível avançar o pedido.",
      );
    }
  }

  const produtoSelecionado = itens.find(
    (item) => item.id === Number(itemSelecionado),
  );

  const totalCentavos = produtoSelecionado
    ? produtoSelecionado.preco_centavos * quantidade
    : 0;

  function formatarPreco(valor: number) {
    return (valor / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  async function handleCriarPedido(
    evento: React.FormEvent<HTMLFormElement>,
  ) {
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

      // Atualiza a listagem de pedidos após o cadastro
      const pedidosAtualizados = await listarPedidos(
        filtroSituacao || undefined,
      );

      setPedidos(pedidosAtualizados);

    } catch (problema) {
      setMensagem(
        problema instanceof Error
          ? problema.message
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
        <section className="introducao">
          <Link to="/" className="botao-voltar">
            ← Voltar para a página inicial
          </Link>

          <div>
            <span className="etiqueta">PAINEL DE CONTROLE</span>
            <h1>Visão geral</h1>
            <p>
              Gerencie os pedidos e acompanhe o funcionamento da cantina.
            </p>
          </div>
        </section>

        <section className="resumo">
          <div className="resumo-cartao">
            <span className="resumo-icone">▤</span>
            <div>
              <p>Produtos cadastrados</p>
              <strong>{itens.length}</strong>
            </div>
          </div>

          <div className="resumo-cartao">
            <span className="resumo-icone">＋</span>
            <div>
              <p>Pedidos</p>
              <strong>{pedidos.length}</strong>
            </div>
          </div>
        </section>

        <section className="secao-pedido">
          <div className="secao-cabecalho">
            <div>
              <h2>Novo pedido</h2>
              <p>Selecione um produto e informe a quantidade.</p>
            </div>
          </div>

          <form onSubmit={handleCriarPedido} className="formulario-pedido">
            <div className="campo-pedido">
              <label htmlFor="produto">Produto</label>

              <select
                id="produto"
                value={itemSelecionado}
                onChange={(evento) => {
                  setItemSelecionado(evento.target.value);
                  setMensagem("");
                }}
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
                type="number"
                min="1"
                step="1"
                value={quantidade === 0 ? "" : quantidade}
                onFocus={(evento) => {
                  evento.currentTarget.select();
                }}
                onChange={(evento) => {
                  const valor = evento.target.value;
                
                  if (valor === "") {
                    setQuantidade(0);
                  } else {
                    setQuantidade(Number(valor));
                  }
                
                  setMensagem("");
                }}
                onBlur={() => {
                  if (quantidade > 0) {
                    setQuantidade(Math.floor(quantidade));
                  }
                }}
                disabled={criando}
              />
            </div>

            <div className="resumo-pedido">
              <div>
                <span>Preço unitário</span>
                <strong>
                  {produtoSelecionado
                    ? formatarPreco(produtoSelecionado.preco_centavos)
                    : formatarPreco(0)}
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

            {mensagem && (
              <p className="mensagem">
                {mensagem}
              </p>
            )}
          </form>
        </section>

        
        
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
                onChange={(evento) => setFiltroSituacao(evento.target.value)}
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

          {carregandoPedidos && (
            <div className="pedidos-estado">
              <p>Carregando pedidos...</p>
            </div>
          )}

          {erroPedidos && (
            <div className="pedidos-estado pedidos-estado-erro">
              <p>{erroPedidos}</p>
            </div>
          )}

          {!carregandoPedidos && !erroPedidos && pedidos.length === 0 && (
            <div className="pedidos-vazio">
              <span className="pedidos-vazio-icone">▤</span>
              <h3>Nenhum pedido encontrado</h3>
              <p>
                Não existem pedidos registrados nesta situação.
                Experimente selecionar outro filtro.
              </p>
            </div>
          )}

          {!carregandoPedidos && !erroPedidos && pedidos.length > 0 && (
            <div className="lista-pedidos">
              {pedidos.map((pedido) => {
                const etapaAtual =
                  pedido.situacao === "recebido"
                    ? 1
                    : pedido.situacao === "em preparo"
                      ? 2
                      : 3;

                const nomeSituacao =
                  pedido.situacao === "recebido"
                    ? "Recebido"
                    : pedido.situacao === "em preparo"
                      ? "Em preparo"
                      : "Pronto";

                return (
                  <article className="pedido-cartao" key={pedido.id}>
                    <div className="pedido-topo">
                      <span className="pedido-identificacao">
                        Pedido #{pedido.id}
                      </span>

                      <span
                        className={`situacao situacao-${pedido.situacao.replace(" ", "-")}`}
                      >
                        <span className="situacao-ponto"></span>
                        {nomeSituacao}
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
                        <strong>
                          {new Date(pedido.data).toLocaleString("pt-BR")}
                        </strong>
                      </div>

                      <div className="pedido-detalhe pedido-valor">
                        <span>Valor total</span>
                        <strong>
                          {formatarPreco(pedido.total_centavos)}
                        </strong>
                      </div>
                    </div>

                    <div className="pedido-progresso">
                      <div className="progresso-etapa">
                        <span className={etapaAtual >= 1 ? "etapa-concluida" : ""}>
                          1
                        </span>
                        <small>Recebido</small>
                      </div>

                      <div className={`progresso-linha ${etapaAtual >= 2 ? "linha-concluida" : ""}`}></div>

                      <div className="progresso-etapa">
                        <span className={etapaAtual >= 2 ? "etapa-concluida" : ""}>
                          2
                        </span>
                        <small>Em preparo</small>
                      </div>

                      <div className={`progresso-linha ${etapaAtual >= 3 ? "linha-concluida" : ""}`}></div>

                      <div className="progresso-etapa">
                        <span className={etapaAtual >= 3 ? "etapa-concluida" : ""}>
                          3
                        </span>
                        <small>Pronto</small>
                      </div>
                    </div>

                    <div className="pedido-acoes">
                      {pedido.situacao !== "pronto" ? (
                        <button
                          type="button"
                          className="botao-avancar"
                          onClick={() => handleAvancarPedido(pedido.id)}
                        >
                          {pedido.situacao === "recebido"
                            ? "Iniciar preparo"
                            : "Marcar como pronto"}
                        </button>
                      ) : (
                        <span className="pedido-finalizado">
                          Pedido finalizado
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>



        <section className="secao-pedido">
          <div className="secao-cabecalho">
            <div>
              <h2>Alterar preço</h2>
              <p>Atualize o valor dos produtos disponíveis na cantina.</p>
            </div>
          </div>

          <form
            onSubmit={handleAtualizarPreco}
            className="formulario-pedido"
          >
            <div className="campo-pedido">
              <label htmlFor="produto-preco">Produto</label>

              <select
                id="produto-preco"
                value={itemPrecoSelecionado}
                onChange={(evento) => {
                  setItemPrecoSelecionado(evento.target.value);
                  setMensagemPreco("");
                }}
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
                  setNovoPreco(evento.target.value);
                  setMensagemPreco("");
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

            {mensagemPreco && (
              <p className="mensagem">{mensagemPreco}</p>
            )}
          </form>
        </section>


        <section className="secao-cardapio">
          <div className="secao-cabecalho">
            <div>
              <h2>Cardápio</h2>
              <p>Produtos disponíveis para novos pedidos.</p>
            </div>

            <span className="contador">
              {itens.length} produtos
            </span>
          </div>

          {carregando && (
            <p className="mensagem">Carregando cardápio...</p>
          )}

          {erro && (
            <p className="mensagem mensagem-erro">{erro}</p>
          )}

          {!carregando && !erro && (
            <div className="grade-produtos">
              {itens.map((item) => (
                <article className="produto-cartao" key={item.id}>
                  <div className="produto-icone">▦</div>

                  <div className="produto-informacoes">
                    <h3>{item.nome}</h3>
                    <span>Disponível no cardápio</span>
                  </div>

                  <strong className="produto-preco">
                    {formatarPreco(item.preco_centavos)}
                  </strong>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Cantina;
