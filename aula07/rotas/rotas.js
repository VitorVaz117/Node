//Rotas será um modulo utilizado dentro do index

const express = require('express')
const rotas = express.Router()//cria um objeto Router e armazena em rotas

let cursosInfo = [
  { curso: 'node', info: 'Curso de Node' },
  { curso: 'react', info: 'Curso de React' },
  { curso: 'java', info: 'Curso de Java' },
  { curso: 'arduino', info: 'Curso de Arduino' }
  //Aqui temos um array com 4 objetos. Esses dados estão armazenados na memória do servidor. Ainda não estamos utilizando um banco de dados.
]

//Essa rota responde quando alguém acessa o endereço principal do módulo.
rotas.get('/', (req, res) => {
  res.json({ ola: 'Seja bem vindo' })
})

rotas.get('/:cursoid', (req, res) => {

  ///:cursoid significa que estamos criando uma rota com um parâmetro dinâmico. Por exemplo: node - react - java - arduino

  const curso = req.params.cursoid//Estamos extraindo esse parâmetro da requisição e armazenando na variável curso. Portanto, curso receberá o valor node.

  //Importante: req.params é um objeto que contém os parâmetros definidos na rota.

  const cursoI = cursosInfo.find(i => i.curso == curso)
  /*
  - cursosInfo.find(): procura um elemento no array.
  - i: representa cada objeto analisado durante a busca.
  - i.curso: acessa a propriedade curso daquele objeto.
  - == curso: verifica se o nome do curso corresponde ao parâmetro recebido.
    Se encontrar, retorna o objeto completo. Se não encontrar, find() retorna undefined.
  */
  if (!cursoI) {
    //!cursoI verifica se a variável está com um valor falsy. Como find() retorna undefined quando não encontra, a condição será verdadeira.
    res
      .status(400)//Define o código HTTP 400 (Bad Request).
      .json({ erro: 'Curso nao encontrado', cursoPesquisado: curso })
  } else {
    res.status(200).json(cursoI)//Se encontrar: 
    //- 200: requisição realizada com sucesso.
    //- json(cursoI): envia os dados do curso encontrado.
  }
})

module.exports = rotas
/*
Essa linha disponibiliza o objeto rotas para outros arquivos.

No seu index.js, você fez: const rotas = require('./rotas/rotas')

Portanto, o index.js recebe o Router que foi exportado e consegue utilizá-lo com: app.use('/', rotas)
*/

