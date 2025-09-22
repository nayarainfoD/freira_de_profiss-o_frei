import { connection } from "../connection.js"


export async function listarinscricao() {
  const comando = `
    SELECT * 
      FROM inscricao
  `

  let [registros] = await connection.query(comando);
  return registros;
}

export async function consultarinscricao(id) {
  const comando = `
    SELECT * 
      FROM inscricao
     WHERE id_inscricao = ?
  `

  let [registros] = await connection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM inscricao
     WHERE nome like ?
  `

  let [registros] = await connection.query(comando, ['%'+nome+'%']);
  return registros;
}



export async function inseririnscricao(novoinscricao) {
  const comando = `
    INSERT INTO inscricao (nome, email, senha, id_esqueci_senha, id_criar_conta)
               values (?, ?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [
    novoinscricao.nome,
    novoinscricao.email,
    novoinscricao.senha,
    novoinscricao.id_esqueci_senha,
    novoinscricao.id_criar_conta
  ]);
  return info.insertId;
}



export async function alterarinscricao(id, novosDados) {
  const comando = `
    UPDATE inscricao
       SET nome = ?,
           email = ?,
           senha = ?,
           id_esqueci_senha = ?,
           id_criar_conta = ?
     WHERE id_inscricao = ?
  `

  let [info] = await connection.query(comando, [
    novosDados.nome,
    novosDados.email,
    novosDados.senha,
    novosDados.id_esqueci_senha,
    novosDados.id_criar_conta,
    id
  ])
}


export async function deletarinscricao(id) {
  const comando = `
    DELETE FROM inscricao
          WHERE id_inscricao = ?
  `

  let [info] = await connection.query(comando, [id]);
  return info; 
}
