import { connection } from "../connection.js"


export async function listarcriar_conta() {
  const comando = `
    SELECT * 
      FROM criar_conta
  `

  let [registros] = await connection.query(comando);
  return registros;
}


export async function consultarcriar_conta(id) {
  const comando = `
    SELECT * 
      FROM criar_conta
     WHERE id_criar_conta = ?
  `

  let [registros] = await connection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM criar_conta
     WHERE nome like ?
  `

  let [registros] = await connection.query(comando, ['%' + nome + '%']);
  return registros;
}


export async function inserircriar_conta(novocriarconta) {
  const comando = `
    INSERT INTO criar_conta 
      (nome, email, telefone, id_escolaridade, previsao_chegada_feira, cpf, como_ficou_sabendo_da_feira, id_ja_foi_aluno_do_frei)
    values (?, ?, ?, ?, ?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [
    novocriarconta.nome,
    novocriarconta.email,
    novocriarconta.telefone,
    novocriarconta.id_escolaridade,
    novocriarconta.previsao_chegada_feira,
    novocriarconta.cpf,
    novocriarconta.como_ficou_sabendo_da_feira,
    novocriarconta.id_ja_foi_aluno_do_frei
  ]);
  return info.insertId;
}


export async function alterarcriar_conta(id, novosDados) {
  const comando = `
    UPDATE criar_conta
       SET nome = ?,
           email = ?,
           telefone = ?,
           id_escolaridade = ?,
           previsao_chegada_feira = ?,
           cpf = ?,
           como_ficou_sabendo_da_feira = ?,
           id_ja_foi_aluno_do_frei = ?
     WHERE id_criar_conta = ?
  `

  let [info] = await connection.query(comando, [
    novosDados.nome,
    novosDados.email,
    novosDados.telefone,
    novosDados.id_escolaridade,
    novosDados.previsao_chegada_feira,
    novosDados.cpf,
    novosDados.como_ficou_sabendo_da_feira,
    novosDados.id_ja_foi_aluno_do_frei,
    id
  ])
}


export async function deletarcriar_conta(id) {
  const comando = `
    DELETE FROM criar_conta
          WHERE id_criar_conta = ?
  `

  let [info] = await connection.query(comando, [id]);
  return info; 
}
