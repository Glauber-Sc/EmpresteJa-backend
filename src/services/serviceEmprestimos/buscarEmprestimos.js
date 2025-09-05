import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Buscaremprestimos {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT * FROM public.emprestimos            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(id) {
        const emprestimos = await clienteDB_empresteja.query(`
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

export default new Buscaremprestimos();
