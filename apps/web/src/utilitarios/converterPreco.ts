// Converte um preço em reais para centavos.
export function converterPrecoParaCentavos(valor: string): number {
  const preco = Number(valor.replace(",", "."));

  if (!Number.isFinite(preco) || preco <= 0) {
    return 0;
  }

  return Math.round(preco * 100);
}