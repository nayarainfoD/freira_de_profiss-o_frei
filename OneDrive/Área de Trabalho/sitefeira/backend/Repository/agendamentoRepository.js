import { connection } from "../connection.js"


export async function listaragendamento() {
  const comando = `
    SELECT * 
      FROM agendamento
  `

  let [registros] = await connection.query(comando);
  return registros;
}


export async function consultaragendamento(id) {
  const comando = `
    SELECT * 
      FROM agendamento
     WHERE id_agendamento = ?
  `

  let [registros] = await connection.query(comando, [id]);
  return registros[0];
}


export async function inseriragendamento(novo) {
  const comando = `
    INSERT INTO agendamento (nome, tell, agendamento, numero_qrcode)
               VALUES (?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [
    novo.nome,
    novo.tell,
    novo.agendamento,
    novo.numero_qrcode
  ]);
  return info.insertId;
}


export async function alteraragendamento(id, novosDados) {
  const comando = `
    UPDATE agendamento
       SET nome = ?,
           tell = ?,
           agendamento = ?,
           numero_qrcode = ?
     WHERE id_agendamento = ?
  `

  let [info] = await connection.query(comando, [
    novosDados.nome,
    novosDados.tell,
    novosDados.agendamento,
    novosDados.numero_qrcode,
    id
  ]);
}


export async function removeragendamento(id) {
  const comando = `
    DELETE FROM agendamento
          WHERE id_agendamento = ?
  `

  let [info] = await connection.query(comando, [id]);
  return info; 
}
