export function calcularEmprestimo({
    valor_capital,
    juros_percentual,
    qtd_parcelas }) {

    const valor_total_com_juros = parseFloat(
        (valor_capital * (1 + juros_percentual / 100)).toFixed(2)
    );

    const valor_parcela = parseFloat(
        (valor_total_com_juros / qtd_parcelas).toFixed(2)
    );

    return {
        valor_total_com_juros,
        valor_parcela
    }
}
