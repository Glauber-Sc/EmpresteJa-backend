import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';

class Adicionaremprestimos {
    async adicionar(adicionarBody, transaction) {
        const {
            cliente_id,
            valor_capital,
            valor_parcela,
            qtd_parcelas,
            data_inicio,
            data_final,
            periodicidade_id,
            juros_percentual,
            valor_total_com_juros
        } = adicionarBody;

        const criado_em = formatarData(new Date());

        const retornoAdicionar = await clienteDB_empresteja.query(`
            INSERT INTO public.emprestimos (cliente_id, valor_capital, valor_parcela, qtd_parcelas, data_inicio, data_final, periodicidade_id, juros_percentual, valor_total_com_juros, criado_em)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING *
        `, {
            transaction,
            bind: [cliente_id, valor_capital, valor_parcela, qtd_parcelas, data_inicio, data_final, periodicidade_id, juros_percentual, valor_total_com_juros, criado_em],
            type: QueryTypes.INSERT,
        })
        if (retornoAdicionar.length === 0) return;

        console.log("Emprestimo inserido com sucesso:", retornoAdicionar);
        return retornoAdicionar[0]
    }

}

export default new Adicionaremprestimos();