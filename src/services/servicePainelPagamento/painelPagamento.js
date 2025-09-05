// // import { QueryTypes } from 'sequelize';
// // import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

// // import adicionarPagamentos from '../servicePagamentos/adicionarPagamentos.js';

// // class PainelPagamento {

// //     async pagar({ emprestimo_id, valor_pago }) {
// //         const transaction = await clienteDB_empresteja.transaction();

// //         try {
// //             const pagamento = await adicionarPagamentos.adicionar({
// //                 emprestimo_id,
// //                 valor_pago,
// //             });

// //             await transaction.commit();
// //             return pagamento;
// //         } catch (error) {
// //             await transaction.rollback();
// //             console.error('Erro ao registrar pagamento:', error);
// //             throw new Error('Erro ao registrar pagamento: ' + error.message);
// //         }
// //     }

// //     async buscarTodos() {
// //         const resultado = await clienteDB_empresteja.query(
// //             `
// //     SELECT 
// //       c.id AS cliente_id,
// //       c.nome AS cliente_nome,
// //       e.id AS emprestimo_id,
// //       e.valor_parcela,
// //       COUNT(par.id) AS total_parcelas,

// //       FLOOR((
// //         SELECT COALESCE(SUM(pag.valor_pago), 0)
// //         FROM public.pagamentos pag
// //         WHERE pag.emprestimo_id = e.id
// //       ) / e.valor_parcela) AS parcelas_pagas,

// //       COUNT(par.id) - FLOOR((
// //         SELECT COALESCE(SUM(pag.valor_pago), 0)
// //         FROM public.pagamentos pag
// //         WHERE pag.emprestimo_id = e.id
// //       ) / e.valor_parcela) AS parcelas_pendentes,

// //       (COUNT(par.id) * e.valor_parcela) - (
// //         SELECT COALESCE(SUM(pag.valor_pago), 0)
// //         FROM public.pagamentos pag
// //         WHERE pag.emprestimo_id = e.id
// //       ) AS valor_pendente

// //     FROM public.clientes c
// //     INNER JOIN public.emprestimos e ON c.id = e.cliente_id
// //     INNER JOIN public.parcelas par ON e.id = par.emprestimo_id

// //     GROUP BY c.id, c.nome, e.id, e.valor_parcela
// //     ORDER BY c.nome;
// //     `,
// //             {
// //                 type: QueryTypes.SELECT,
// //             }
// //         );

// //         return resultado;
// //     }


// //     async buscarPorId(id) {
// //         const resultado = await clienteDB_empresteja.query(
// //             `
// //     SELECT 
// //       c.id AS cliente_id,
// //       c.nome AS cliente_nome,
// //       e.id AS emprestimo_id,
// //       e.valor_parcela,
// //       e.valor_total_com_juros,
// //       e.data_inicio,
// //       COUNT(par.id) AS total_parcelas,

// //       FLOOR((
// //         SELECT COALESCE(SUM(pag.valor_pago), 0)
// //         FROM public.pagamentos pag
// //         WHERE pag.emprestimo_id = e.id
// //       ) / e.valor_parcela) AS parcelas_pagas,

// //       COUNT(par.id) - FLOOR((
// //         SELECT COALESCE(SUM(pag.valor_pago), 0)
// //         FROM public.pagamentos pag
// //         WHERE pag.emprestimo_id = e.id
// //       ) / e.valor_parcela) AS parcelas_pendentes,

// //       (COUNT(par.id) * e.valor_parcela) - (
// //         SELECT COALESCE(SUM(pag.valor_pago), 0)
// //         FROM public.pagamentos pag
// //         WHERE pag.emprestimo_id = e.id
// //       ) AS valor_pendente

// //     FROM public.clientes c
// //     INNER JOIN public.emprestimos e ON c.id = e.cliente_id
// //     INNER JOIN public.parcelas par ON e.id = par.emprestimo_id

// //     WHERE c.id = :id
// //     GROUP BY c.id, c.nome, e.id, e.valor_parcela
// //     LIMIT 1;
// //     `,
// //             {
// //                 replacements: { id },
// //                 type: QueryTypes.SELECT,
// //             }
// //         );

// //         return resultado[0];
// //     }



// //     async buscarPagamentosPorDia(emprestimo_id) {
// //   const resultado = await clienteDB_empresteja.query(
// //     `
// //     SELECT 
// //       TO_CHAR(data_pagamento::date, 'YYYY-MM-DD') AS data_pagamento,
// //       SUM(valor_pago) AS total_pago,
// //       STRING_AGG(DISTINCT codigo_pagamento, ', ') AS codigo_pagamento
// //     FROM public.pagamentos
// //     WHERE emprestimo_id = :emprestimo_id
// //     GROUP BY data_pagamento::date
// //     ORDER BY data_pagamento::date DESC
// //     `,
// //     {
// //       replacements: { emprestimo_id },
// //       type: QueryTypes.SELECT,
// //     }
// //   );

// //   return resultado;
// // }



// // }

// // export default new PainelPagamento();



// import { QueryTypes } from 'sequelize';
// import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
// import adicionarPagamentos from '../servicePagamentos/adicionarPagamentos.js';

// class PainelPagamento {

//   async pagar({ emprestimo_id, valor_pago }) {
//     const transaction = await clienteDB_empresteja.transaction();

//     try {
//       const pagamento = await adicionarPagamentos.adicionar({
//         emprestimo_id,
//         valor_pago,
//       });

//       await transaction.commit();
//       return pagamento;
//     } catch (error) {
//       await transaction.rollback();
//       console.error('Erro ao registrar pagamento:', error);
//       throw new Error('Erro ao registrar pagamento: ' + error.message);
//     }
//   }

//   async buscarTodos() {
//     const resultado = await clienteDB_empresteja.query(
//       `
//       SELECT 
//         c.id AS cliente_id,
//         c.nome AS cliente_nome,
//         e.id AS emprestimo_id,
//         e.valor_parcela,
//         e.valor_total_com_juros,
//         COUNT(par.id) AS total_parcelas,

//         FLOOR((
//           SELECT COALESCE(SUM(pag.valor_pago), 0)
//           FROM public.pagamentos pag
//           WHERE pag.emprestimo_id = e.id
//         ) / e.valor_parcela) AS parcelas_pagas,

//         COUNT(par.id) - FLOOR((
//           SELECT COALESCE(SUM(pag.valor_pago), 0)
//           FROM public.pagamentos pag
//           WHERE pag.emprestimo_id = e.id
//         ) / e.valor_parcela) AS parcelas_pendentes,

//         e.valor_total_com_juros - (
//           SELECT COALESCE(SUM(pag.valor_pago), 0)
//           FROM public.pagamentos pag
//           WHERE pag.emprestimo_id = e.id
//         ) AS valor_pendente

//       FROM public.clientes c
//       INNER JOIN public.emprestimos e ON c.id = e.cliente_id
//       INNER JOIN public.parcelas par ON e.id = par.emprestimo_id

//       GROUP BY c.id, c.nome, e.id, e.valor_parcela, e.valor_total_com_juros
//       ORDER BY c.nome;
//       `,
//       {
//         type: QueryTypes.SELECT,
//       }
//     );

//     return resultado;
//   }

//   async buscarPorId(id) {
//     const resultado = await clienteDB_empresteja.query(
//       `
//       SELECT 
//         c.id AS cliente_id,
//         c.nome AS cliente_nome,
//         e.id AS emprestimo_id,
//         e.valor_parcela,
//         e.valor_total_com_juros,
//         e.data_inicio,
//         COUNT(par.id) AS total_parcelas,

//         FLOOR((
//           SELECT COALESCE(SUM(pag.valor_pago), 0)
//           FROM public.pagamentos pag
//           WHERE pag.emprestimo_id = e.id
//         ) / e.valor_parcela) AS parcelas_pagas,

//         COUNT(par.id) - FLOOR((
//           SELECT COALESCE(SUM(pag.valor_pago), 0)
//           FROM public.pagamentos pag
//           WHERE pag.emprestimo_id = e.id
//         ) / e.valor_parcela) AS parcelas_pendentes,

//         e.valor_total_com_juros - (
//           SELECT COALESCE(SUM(pag.valor_pago), 0)
//           FROM public.pagamentos pag
//           WHERE pag.emprestimo_id = e.id
//         ) AS valor_pendente

//       FROM public.clientes c
//       INNER JOIN public.emprestimos e ON c.id = e.cliente_id
//       INNER JOIN public.parcelas par ON e.id = par.emprestimo_id

//       WHERE c.id = :id
//       GROUP BY c.id, c.nome, e.id, e.valor_parcela, e.valor_total_com_juros, e.data_inicio
//       LIMIT 1;
//       `,
//       {
//         replacements: { id },
//         type: QueryTypes.SELECT,
//       }
//     );

//     return resultado[0];
//   }

//   async buscarPagamentosPorDia(emprestimo_id) {
//     const resultado = await clienteDB_empresteja.query(
//       `
//       SELECT 
//         TO_CHAR(data_pagamento::date, 'YYYY-MM-DD') AS data_pagamento,
//         SUM(valor_pago) AS total_pago,
//         STRING_AGG(DISTINCT codigo_pagamento, ', ') AS codigo_pagamento
//       FROM public.pagamentos
//       WHERE emprestimo_id = :emprestimo_id
//       GROUP BY data_pagamento::date
//       ORDER BY data_pagamento::date DESC
//       `,
//       {
//         replacements: { emprestimo_id },
//         type: QueryTypes.SELECT,
//       }
//     );

//     return resultado;
//   }

// }

// export default new PainelPagamento();





import { QueryTypes } from 'sequelize';
import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import adicionarPagamentos from '../servicePagamentos/adicionarPagamentos.js';

class PainelPagamento {

    async pagar({ emprestimo_id, valor_pago }) {
        const transaction = await clienteDB_empresteja.transaction();

        try {
            const pagamento = await adicionarPagamentos.adicionar({
                emprestimo_id,
                valor_pago,
            });
            { transaction }

            await transaction.commit();
            return pagamento;
        } catch (error) {
            await transaction.rollback();
            console.error('Erro ao registrar pagamento:', error);
            throw new Error('Erro ao registrar pagamento: ' + error.message);
        }
    }



    async buscarPagamentos() {
        const resultado = await clienteDB_empresteja.query(
            `
      WITH ultima_fechada AS (
        SELECT fechado_em
        FROM public.contabilidade_fechada
        WHERE "data" = CURRENT_DATE
        LIMIT 1
      )
      SELECT
        p.id,
        p.emprestimo_id,
        p.valor_pago,
        p.data_pagamento,
        p.codigo_pagamento,
        c.id   AS cliente_id,
        c.nome AS cliente_nome
      FROM public.pagamentos p
      JOIN public.emprestimos e ON e.id = p.emprestimo_id
      JOIN public.clientes   c ON c.id = e.cliente_id
      WHERE p.data_pagamento::date = CURRENT_DATE
        AND p.data_pagamento >= COALESCE(
              (SELECT fechado_em FROM ultima_fechada),
              date_trunc('day', now())
            )
      ORDER BY p.data_pagamento DESC, p.id DESC
      `,
            { type: QueryTypes.SELECT }
        );
        return resultado;
    }





    async buscarTodos() {
        const resultado = await clienteDB_empresteja.query(
            `
    WITH pago AS (
      SELECT emprestimo_id, COALESCE(SUM(valor_pago), 0) AS total_pago
      FROM public.pagamentos
      GROUP BY emprestimo_id
    )
    SELECT 
      c.id AS cliente_id,
      c.nome AS cliente_nome,
      e.id AS emprestimo_id,
      e.valor_parcela,
      e.valor_total_com_juros,
      COUNT(par.id) AS total_parcelas,

      FLOOR(COALESCE(p.total_pago,0) / e.valor_parcela) AS parcelas_pagas,

      COUNT(par.id) - FLOOR(COALESCE(p.total_pago,0) / e.valor_parcela) AS parcelas_pendentes,

      (e.valor_total_com_juros - COALESCE(p.total_pago,0)) AS valor_pendente

    FROM public.clientes c
    INNER JOIN public.emprestimos e ON c.id = e.cliente_id
    INNER JOIN public.parcelas par ON e.id = par.emprestimo_id
    LEFT JOIN pago p ON p.emprestimo_id = e.id

    GROUP BY c.id, c.nome, e.id, e.valor_parcela, e.valor_total_com_juros, COALESCE(p.total_pago,0)
    HAVING (e.valor_total_com_juros - COALESCE(p.total_pago,0)) > 0
    ORDER BY c.nome;
    `,
            { type: QueryTypes.SELECT }
        );
        return resultado;
    }




    async buscarPorId(id) {
        const resultado = await clienteDB_empresteja.query(
            `
    WITH pago AS (
      SELECT emprestimo_id, COALESCE(SUM(valor_pago), 0) AS total_pago
      FROM public.pagamentos
      GROUP BY emprestimo_id
    )
    SELECT 
      c.id AS cliente_id,
      c.nome AS cliente_nome,
      e.id AS emprestimo_id,
      e.valor_parcela,
      e.valor_total_com_juros,
      e.data_inicio,
      COUNT(par.id) AS total_parcelas,

      FLOOR(COALESCE(p.total_pago,0) / e.valor_parcela) AS parcelas_pagas,
      COUNT(par.id) - FLOOR(COALESCE(p.total_pago,0) / e.valor_parcela) AS parcelas_pendentes,
      (e.valor_total_com_juros - COALESCE(p.total_pago,0)) AS valor_pendente

    FROM public.clientes c
    INNER JOIN public.emprestimos e ON c.id = e.cliente_id
    INNER JOIN public.parcelas par ON e.id = par.emprestimo_id
    LEFT JOIN pago p ON p.emprestimo_id = e.id
    WHERE c.id = :id
    GROUP BY c.id, c.nome, e.id, e.valor_parcela, e.valor_total_com_juros, e.data_inicio, COALESCE(p.total_pago,0)
    HAVING (e.valor_total_com_juros - COALESCE(p.total_pago,0)) > 0
    LIMIT 1;
    `,
            { replacements: { id }, type: QueryTypes.SELECT }
        );
        return resultado[0];
    }


    async buscarPagamentosPorDia(emprestimo_id) {
        const resultado = await clienteDB_empresteja.query(
            `
      SELECT 
        TO_CHAR(data_pagamento::date, 'YYYY-MM-DD') AS data_pagamento,
        SUM(valor_pago) AS total_pago,
        STRING_AGG(DISTINCT codigo_pagamento, ', ') AS codigo_pagamento
      FROM public.pagamentos
      WHERE emprestimo_id = :emprestimo_id
      GROUP BY data_pagamento::date
      ORDER BY data_pagamento::date DESC
      `,
            {
                replacements: { emprestimo_id },
                type: QueryTypes.SELECT,
            }
        );

        return resultado;
    }

}

export default new PainelPagamento();
