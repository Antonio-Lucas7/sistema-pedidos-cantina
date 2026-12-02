// Converte centavos para o formato monetário brasileiro.
export function formatarPreco(valor: number): string {
  return (valor / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

//   function formatarPreco(valor: number) {
//    return (valor / 100).toLocaleString("pt-BR", {
//      style: "currency",
//      currency: "BRL",
//    });
//  }