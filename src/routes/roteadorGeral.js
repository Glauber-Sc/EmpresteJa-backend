/**
 * Roteador geral do backend
 * Engloba toda as rotas a serem utilizadas definindo um padrão "/(categoria)"
 * Faz a chamada do middleware para autenticação da requisição
 * e caso seja aceita direciona para o roteador especifico da categoria.
 */

import { Router } from "express";

import autenticarUsuario from '../middlewares/autenticarUsuario.js';

import roteadorSessao from './roteadorSessao.js';
import roteadorClientes from "./roteadorClientes.js";
import roteadorEmprestimos from "./roteadorEmprestimos.js";
import roteadorClientesComEmprestimo from "./roteadorClientesComEmprestimos.js"
import roteadorParcelas from "./roteadorParcelas.js";
import roteadorPagamentos from "./roteadorPagamentos.js";
import roteadorPainelPagamento from "./roteadorPainelPagamento.js"
import roteadorPeriodicidades from "./roteadorPeriodicidades.js";
import roteadorEmprestimoComCliente from "./roteadorEmprestimoComCliente.js";
import roteadorContabilidadeFechada from "./roteadorContabilidadeFechada.js";

const router = new Router();

// O roteador de sessão não utiliza a autenticação, pois somente a partir dele o usuário recebe o token.
router.use('/usuario', roteadorSessao);
router.use('/cliente', autenticarUsuario, roteadorClientes);
router.use('/emprestimo', autenticarUsuario, roteadorEmprestimos);
router.use('/cliente-com-emprestimo', autenticarUsuario, roteadorClientesComEmprestimo);
router.use('/parcela', autenticarUsuario, roteadorParcelas)
router.use('/pagamento', autenticarUsuario, roteadorPagamentos)
router.use('/painel-pagamentos', autenticarUsuario, roteadorPainelPagamento);
router.use('/periodicidade', autenticarUsuario, roteadorPeriodicidades);
router.use('/novo-emprestimo', roteadorEmprestimoComCliente);
router.use('/contabilidade', roteadorContabilidadeFechada);

export default router;