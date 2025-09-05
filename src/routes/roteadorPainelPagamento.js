import { Router } from 'express';
import controllerPainelPagamento from '../controllers/controllerPainelPagamento.js';

const roteadorPainelPagamento = Router();

roteadorPainelPagamento.post('/pagar', controllerPainelPagamento.pagar);
roteadorPainelPagamento.get('/buscarTodos', controllerPainelPagamento.buscarTodos);
roteadorPainelPagamento.get('/buscar/:id', controllerPainelPagamento.buscarPorId);
roteadorPainelPagamento.get('/historico/:emprestimo_id', controllerPainelPagamento.historicoDiario);
roteadorPainelPagamento.get('/pagamentos', controllerPainelPagamento.listarPagamentos);



export default roteadorPainelPagamento;
