import bcrypt from 'bcryptjs';

export function verificaSenha(senha, hash) {
  return bcrypt.compare(senha, hash)
}