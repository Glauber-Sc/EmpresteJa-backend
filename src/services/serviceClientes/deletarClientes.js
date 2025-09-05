import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Deletarclientes {
    async deletar(id) {
        const [retornoDeletado] = await clienteDB_empresteja.query(`
            DELETE FROM public.clientes c
            WHERE c.id = $1
            RETURNING *;        
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (retornoDeletado.length === 0) return;

        return retornoDeletado;
    }

    async buscar(id) {
        const clientes = await clienteDB_empresteja.query(`
            SELECT * FROM public.clientes c
            WHERE c.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (clientes.length === 0) return;

        return clientes[0];
    }

}

export default new Deletarclientes();
