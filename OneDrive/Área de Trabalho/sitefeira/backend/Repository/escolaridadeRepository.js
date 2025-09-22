import { connection } from "../connection.js"


export async function listarescolaridade() {
  const comando = `
    SELECT * 
      FROM escolaridade
  `

  let [registros] = await connection.query(comando);
  return registros;
}


export async function consultarescolaridade(id) {
  const comando = `
    SELECT * 
      FROM escolaridade
     WHERE id_escolaridade = ?
  `

  let [registros] = await connection.query(comando, [id]);
  return registros[0];
}


export async function inserirescolaridade(novo) {
  const comando = `
    INSERT INTO escolaridade (nenhuma, ensino_medio, ensino_fundamental, ensino_superior)
               VALUES (?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [
    novo.nenhuma,
    novo.ensino_medio,
    novo.ensino_fundamental,
    novo.ensino_superior
  ]);
  return info.insertId;
}


export async function alterarescolaridade(id, novosDados) {
  const comando = `
    UPDATE escolaridade
       SET nenhuma = ?,
           ensino_medio = ?,
           ensino_fundamental = ?,
           ensino_superior = ?
     WHERE id_escolaridade = ?
  `

  let [info] = await connection.query(comando, [
    novosDados.nenhuma,
    novosDados.ensino_medio,
    novosDados.ensino_fundamental,
    novosDados.ensino_superior,
    id
  ]);
}


export async function deletarescolaridade(id) {
  const comando = `
    DELETE FROM escolaridade
          WHERE id_escolaridade = ?
  `

  let [info] = await connection.query(comando, [id]);
  return info; 
}
