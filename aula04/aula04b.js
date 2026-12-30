const express = require('express')
/*
- require('express') importa o framework Express.
- express() cria uma aplicação Express.
- app representa sua aplicação, por meio da qual você configura rotas, middlewares e outras funcionalidades.
*/
const app=express()
const porta=process.env.PORT

//Criando rotas GET:
app.get('/',(req,res)=>{
    res.send('Seja Bem Vindo')
})
/*
- app.get() define uma rota que atende requisições HTTP GET.
- '/' representa a página inicial.
- req contém informações da requisição.
- res é utilizado para enviar a resposta.
- res.send() envia o conteúdo ao cliente.
*/

app.get('/canal',(req,res)=>{
    res.json({canal:'CFB Cursos'})
})
/*
A diferença está no res.json().
Ele envia uma resposta no formato JSON.
*/

app.listen(porta || 3000,()=>{console.log('Servidor rodando')})

