import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';

class Alteraremprestimos {
    async alterar(atualizarBody) {
        const {
            id,
            cliente_id,
            valor_capital,
            valor_parcela,
            qtd_parcelas,
            data_inicio,
            data_final,
            periodicidade_id,
            juros_percentual,
            valor_total_com_juros
        } = atualizarBody;

        const atualizado_em = formatarData(new Date());

        const [retornoAtualizar] = await clienteDB_empresteja.query(`
            UPDATE public.emprestimos
            SET cliente_id = $2, valor_capital = $3, valor_parcela = $4, qtd_parcelas = $5, data_inicio = $6, data_final = $7, periodicidade_id = $8, juros_percentual = $9, valor_total_com_juros= $10, atualizado_em = $11
            WHERE id = $1
            RETURNING *
        `, {
            bind: [id, cliente_id, valor_capital, valor_parcela, qtd_parcelas, data_inicio, data_final, periodicidade_id, juros_percentual, valor_total_com_juros, atualizado_em],
            type: QueryTypes.INSERT,
        })

        return retornoAtualizar;
    }

}

export default new Alteraremprestimos();
