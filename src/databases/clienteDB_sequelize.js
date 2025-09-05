import { Sequelize } from "sequelize";

// Processo de configuração do banco de dados utilizando uma nova instância do Sequelize.
const clienteDB_empresteja = new Sequelize(
  process.env.DB_DIRETO_NAME,
  process.env.DB_DIRETO_USER,
  process.env.DB_DIRETO_LOGIN,
  {
    host: process.env.DB_DIRETO_HOST,
    port: Number(process.env.DB_DIRETO_PORT),
    dialect: 'postgres',
    // A configuração abaixo não roda em bancos localhost
    // dialectOptions: {
    //   ssl: {
    //     require: true,
    //     rejectUnauthorized: false
    //   }
    // }
  }
)

// Tenta conectar com o banco configurado.
clienteDB_empresteja.authenticate()
  .then(() => {
    console.log(`Conectado ao banco ${process.env.DB_DIRETO_NAME}`)
  })
  .catch((error) => {
    console.log(`Erro ao conectar com ${process.env.DB_DIRETO_NAME}`, error)
  })

export default clienteDB_empresteja;