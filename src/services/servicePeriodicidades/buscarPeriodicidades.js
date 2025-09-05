import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Buscarperiodicidades {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT * FROM public.periodicidades            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(id) {
        const periodicidades = await clienteDB_empresteja.query(`
            SELECT * FROM public.periodicidades p
            WHERE p.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (periodicidades.length === 0) return;

        return periodicidades[0];
    }

}

export default new Buscarperiodicidades();
