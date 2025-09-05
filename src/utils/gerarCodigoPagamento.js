// import clienteDB_empresteja from '../databases/clienteDB_sequelize.js';
// import { QueryTypes } from 'sequelize';
// import moment from 'moment';

// export async function gerarCodigoPagamento(emprestimo_id) {
//   const dataFormatada = moment().format('YYYYMMDD'); // Ex: 20250808
//   const dataISO = moment().format('YYYY-MM-DD');

//   // 🔹 Verifica se já existe um código para esse empréstimo HOJE
//   const [registroExistente] = await clienteDB_empresteja.query(
//     `
//     SELECT codigo_pagamento
//     FROM pagamentos
//     WHERE emprestimo_id = $1
//       AND TO_CHAR(data_pagamento, 'YYYY-MM-DD') = $2
//     LIMIT 1
//     `,
//     {
//       bind: [emprestimo_id, dataISO],
//       type: QueryTypes.SELECT,
//     }
//   );

//   if (registroExistente) {
//     return registroExistente.codigo_pagamento;
//   }

//   // 🔹 Busca o último código gerado (em qualquer data)
//   const [ultimoRegistro] = await clienteDB_empresteja.query(
//     `
//     SELECT codigo_pagamento
//     FROM pagamentos
//     WHERE codigo_pagamento IS NOT NULL
//     ORDER BY data_pagamento DESC, id DESC
//     LIMIT 1
//     `,
//     {
//       type: QueryTypes.SELECT,
//     }
//   );

//   let novoSequencial = '0001'; // Padrão inicial

//   if (ultimoRegistro?.codigo_pagamento) {
//     const partes = ultimoRegistro.codigo_pagamento.split('-'); // Ex: ['PGM', '20250807', '0001']
//     const ultimoSeq = parseInt(partes[2]);

//     // Incrementa o número sequencial globalmente
//     novoSequencial = String(ultimoSeq + 1).padStart(4, '0');
//   }

//   return `PGM-${dataFormatada}-${novoSequencial}`;
// }


import clienteDB_empresteja from '../databases/clienteDB_sequelize.js';
import { QueryTypes } from 'sequelize';
import moment from 'moment';

export async function gerarCodigoPagamento(emprestimo_id) {
  const hojeYMD = moment().format('YYYYMMDD');   // p/ o código
  // Reaproveita código se já existe HOJE para este empréstimo
  const [existeHoje] = await clienteDB_empresteja.query(
    `
    SELECT codigo_pagamento
    FROM public.pagamentos
    WHERE emprestimo_id = $1
      AND data_pagamento::date = CURRENT_DATE
    LIMIT 1
    `,
    { bind: [emprestimo_id], type: QueryTypes.SELECT }
  );

  if (existeHoje) return existeHoje.codigo_pagamento;

  // Busca o MAIOR sequencial global já usado (independente da data)
  const [seq] = await clienteDB_empresteja.query(
    `
    SELECT COALESCE(MAX( (split_part(codigo_pagamento, '-', 3))::int ), 0) AS ultimo
    FROM public.pagamentos
    `,
    { type: QueryTypes.SELECT }
  );

  const proximo = String((seq?.ultimo ?? 0) + 1).padStart(4, '0');
  return `PGM-${hojeYMD}-${proximo}`;
}
