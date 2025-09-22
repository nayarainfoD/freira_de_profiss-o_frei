import { connection } from "../connection.js";

export async function listarEsqueciSenha() {
  const comando = `
    SELECT * 
      FROM id_esqueciSenha
  `;

  let [registros] = await connection.query(comando);
  return registros;
}

export async function consultarEsqueciSenha(id) {
  const comando = `
    SELECT * 
      FROM esqueciSenha
     WHERE id_esqueci_senha = ?
  `;

  let [registros] = await connection.query(comando, [id]);
  return registros[0];
}

export async function inserirEsqueciSenha(novo) {
  const comando = `
    INSERT INTO esqueciSenha (email, telefone)
               VALUES (?, ?)
  `;

  let [info] = await connection.query(comando, [
    novo.email,
    novo.telefone
  ]);
  return info.insertId;
}

export async function alterarEsqueciSenha(id, novosDados) {
  const comando = `
    UPDATE esqueciSenha
       SET email = ?,
           telefone = ?
     WHERE id_esqueci_senha = ?
  `;

  let [info] = await connection.query(comando, [
    novosDados.email,
    novosDados.telefone,
    id
  ]);
  return info; 
}

export async function removerEsqueciSenha(id) {
  const comando = `
    DELETE FROM esqueciSenha
          WHERE esqueciSenha = ?
  `;

  let [info] = await connection.query(comando, [id]);
  return info; 
}


