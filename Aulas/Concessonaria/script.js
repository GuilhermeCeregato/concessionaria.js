let valor = Number(prompt("Digite o valor do carro:"));
let pagamento = prompt("Escolha a forma: pix, cartao ou financiamento").toLowerCase().trim();
let ValorFinal;
if (pagamento === "pix") {
    ValorFinal = valor - (valor* 0.15) 
alert("Valor final: " + ValorFinal);
} else if (pagamento === "cartao") {
    ValorFinal = valor + (valor* 0.05)
} else if (pagamento === "financiamento") {
    ValorFinal = valor + (valor* 0.20)
}

console.log(ValorFinal);

if (pagamento === "cartao" || pagamento === "financiamento") {
let parcelas = Number(prompt("Quantas parcelas?"));
let valorParcela = ValorFinal / parcelas;
alert (
  "Valor final: " + ValorFinal +
  "\nParcelas: " + parcelas +
  "\nValor da parcela: " + valorParcela
)
}