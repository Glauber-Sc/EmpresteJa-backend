import { Router } from 'express';

import controllerEmprestimoComClientes from '../controllers/controllerEmprestimoComClientes.js';


const roteadorClientesComEmprestimo = Router();


// roteadorClientesComEmprestimo.get('/buscarTodos', controllerEmprestimoComClientes.buscarTodos);
roteadorClientesComEmprestimo.post('/adicionar',  controllerEmprestimoComClientes.adicionarNovo);



export default roteadorClientesComEmprestimo;
