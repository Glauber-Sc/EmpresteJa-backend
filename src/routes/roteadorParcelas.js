import { Router } from 'express';
import controllerParcelas from '../controllers/controllerParcelas.js';

const roteadorParcelas = Router();

roteadorParcelas.get('/buscarTodos', controllerParcelas.buscarTodos);

roteadorParcelas.get('/buscar/:id', controllerParcelas.buscarPorId);

roteadorParcelas.post('/adicionar', controllerParcelas.adicionarNovo);

roteadorParcelas.put('/alterar', controllerParcelas.alterar);

roteadorParcelas.delete('/deletar/:id', controllerParcelas.deletar);

export default roteadorParcelas;
