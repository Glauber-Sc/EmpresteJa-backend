import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';

class Alterarparcelas {
    async alterar(atualizarBody) {
        const {
            id,
            emprestimo_id,
            numero_parcela,
            valor_parcela,
            vencimento,
        } = atualizarBody;


        const atualizado_em = formatarData(new Date());

        const [retornoAtualizar] = await clienteDB_empresteja.query(`
            UPDATE public.parcelas
            SET emprestimo_id = $2, numero_parcela = $3, valor_parcela = $4, vencimento = $5, atualizado_em = $6
            WHERE id = $1
            RETURNING *
        `, {
            bind: [id, emprestimo_id, numero_parcela, valor_parcela, vencimento, atualizado_em],
            type: QueryTypes.SELECT,
        })

        return retornoAtualizar;
    }

}

export default new Alterarparcelas();
