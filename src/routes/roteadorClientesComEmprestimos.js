import { Router } from 'express';
import controllerClienteComEmprestimo from '../controllers/controllerClienteComEmprestimo.js';

const roteadorClientesComEmprestimo = Router();


roteadorClientesComEmprestimo.get('/buscarTodos', controllerClienteComEmprestimo.buscarTodos);
roteadorClientesComEmprestimo.post('/adicionar',  controllerClienteComEmprestimo.adicionarNovo);



export default roteadorClientesComEmprestimo;
