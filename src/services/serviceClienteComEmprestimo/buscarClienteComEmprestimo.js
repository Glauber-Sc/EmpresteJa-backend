import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class BuscarClienteComEmprestimo {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT 
             c.id AS cliente_id,
             c.nome,
             c.cpf,
             c.endereco,
             c.telefone_fixo,
             c.telefone_celular,
             c.bairro,
             c.descricao_negocio,
             e.id AS emprestimo_id,
             e.valor_capital,
             e.valor_parcela,
             e.qtd_parcelas,
             e.data_inicio,
             e.data_final,
             e.periodicidade_id
            FROM public.clientes c
            INNER JOIN public.emprestimos e ON c.id = e.cliente_id
            ORDER BY c.id            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(id) {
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

export default new BuscarClienteComEmprestimo();
