import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import sessaoService from "../services/SessaoService/index.js";
import { verificaSenha } from '../utils/verificarSenha.js';

class SessaoController {
  async login(req, res) {
    try {
      const { email, senha } = req.body;

      const usuario = await sessaoService.procuraUsuario(email);
      if (!usuario) return res.status(404).json({ message: 'Usuário não encontrado' });

      if (!(await verificaSenha(senha, usuario.senha)))
        return res.status(401).json({ message: 'E-mail ou senha incorretos.' });

      const { id, nome } = usuario;

      return res.status(200).json({
        id,
        nome,
        token: jwt.sign({ id }, process.env.JWT_SECRET, {
          expiresIn: process.env.JWT_EXPIRES_IN
        })
      });
    } catch (error) {
      console.log('Erro no controller de sessao login', error);
      return res.status(500).json('Erro interno ao tentar efetuar login.');
    }
  }

  async criarUsuario(req, res) {
    try {
      const { nome, email, senha } = req.body;

      if (!nome || !email || !senha)
        return res.status(400).json({ message: 'Nome, email e senha são obrigatórios.' });

      const usuarioExistente = await sessaoService.procuraUsuario(email);
      if (usuarioExistente)
        return res.status(409).json({ message: 'E-mail já cadastrado.' });

      const senhaHash = await bcrypt.hash(senha, 10);

      const novoUsuario = await sessaoService.criarUsuario({ nome, email, senhaHash });

      return res.status(201).json(novoUsuario);
    } catch (error) {
      console.log('Erro no controller ao criar usuário', error);
      return res.status(500).json({ message: 'Erro interno ao criar usuário.' });
    }
  }
}

export default new SessaoController();
