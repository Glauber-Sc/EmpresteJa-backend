import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Deletarparcelas {
    async deletar(id) {
        const [retornoDeletado] = await clienteDB_empresteja.query(`
            DELETE FROM public.parcelas p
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
        const parcelas = await clienteDB.query(`
            SELECT * FROM public.parcelas p
            WHERE p.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (parcelas.length === 0) return;

        return parcelas[0];
    }

}

export default new Deletarparcelas();
