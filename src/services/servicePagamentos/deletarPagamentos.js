import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Deletarpagamentos {
    async deletar(id) {
        const [retornoDeletado] = await clienteDB_empresteja.query(`
            DELETE FROM public.pagamentos p
            WHERE p.id = $1
            RETURNING *;        
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (retornoDeletado.length === 0) return;

        return retornoDeletado;
    }

    async buscar(id) {
        const pagamentos = await clienteDB_empresteja.query(`
            SELECT * FROM public.pagamentos p
            WHERE p.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (pagamentos.length === 0) return;

        return pagamentos[0];
    }

}

export default new Deletarpagamentos();
