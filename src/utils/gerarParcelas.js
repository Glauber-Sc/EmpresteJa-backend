export function gerarParcelas({ qtd_parcelas, data_inicio, valor_parcela }) {
  const parcelas = [];
  const dataInicial = new Date(data_inicio);

  for (let i = 1; i <= qtd_parcelas; i++) {
    const vencimento = new Date(dataInicial);
    vencimento.setMonth(vencimento.getMonth() + (i - 1));
    const vencimentoFormatado = vencimento.toISOString().split('T')[0]; // YYYY-MM-DD

    parcelas.push({
      numero_parcela: i,
      valor_parcela: parseFloat(valor_parcela.toFixed(2)),
      vencimento: vencimentoFormatado
    });
  }

  return parcelas;
}
