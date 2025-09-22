import { connection } from "../connection.js"


export async function listarjafoialuno() {
  const comando = `
    SELECT * 
      FROM ja_foi_aluno_do_frei
  `

  let [registros] = await connection.query(comando);
  return registros;
}


export async function consultarjafoialuno(id) {
  const comando = `
    SELECT * 
      FROM ja_foi_aluno_do_frei
     WHERE id_ja_foi_aluno_do_frei = ?
  `

  let [registros] = await connection.query(comando, [id]);
  return registros[0];
}


export async function inserirjafoialuno(novo) {
  const comando = `
    INSERT INTO ja_foi_aluno_do_frei (sim, nao)
               VALUES (?, ?)
  `

  let [info] = await connection.query(comando, [
    novo.sim,
    novo.nao
  ]);
  return info.insertId;
}


export async function alterarjafoialuno(id, novosDados) {
  const comando = `
    UPDATE ja_foi_aluno_do_frei
       SET sim = ?,
           nao = ?
     WHERE id_ja_foi_aluno_do_frei = ?
  `

  let [info] = await connection.query(comando, [
    novosDados.sim,
    novosDados.nao,
    id
  ]);
}


export async function removerjafoialuno(id) {
  const comando = `
    DELETE FROM ja_foi_aluno_do_frei
          WHERE id_ja_foi_aluno_do_frei = ?
  `

  let [info] = await connection.query(comando, [id]);
  return info; 
}
