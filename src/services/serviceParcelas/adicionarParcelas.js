import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';

class Adicionarparcelas {
    async adicionar(adicionarBody, transaction) {
        const {
            emprestimo_id,
            numero_parcela,
            valor_parcela,
            vencimento,
        } = adicionarBody;

        
        const criado_em = formatarData(new Date());

        const retornoAdicionar = await clienteDB_empresteja.query(`
            INSERT INTO public.parcelas (emprestimo_id, numero_parcela, valor_parcela, vencimento, criado_em)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `, {
            transaction,
            bind: [emprestimo_id, numero_parcela, valor_parcela, vencimento, criado_em],
            type: QueryTypes.SELECT,
        })
        if (retornoAdicionar.length === 0) return;

        return retornoAdicionar[0]
    }

}

export default new Adicionarparcelas();