import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Deletaremprestimos {
    async deletar(id) {
        const [retornoDeletado] = await clienteDB_empresteja.query(`
            DELETE FROM public.emprestimos e
            WHERE e.id = $1
            RETURNING *;        
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (retornoDeletado.length === 0) return;

        return retornoDeletado;
    }

    async buscar(id) {
        const emprestimos = await clienteDB.query(`
            SELECT * FROM public.emprestimos e
            WHERE e.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (emprestimos.length === 0) return;

        return emprestimos[0];
    }

}

export default new Deletaremprestimos();
