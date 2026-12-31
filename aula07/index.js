//index será o arquivo principal da API

const express = require('express')//express: importa o framework Express
const rotas = require('./rotas/rotas');//rotas: importa o arquivo que contém as rotas da API
const porta = process.env.PORT || 3000//porta: verifica se existe uma porta definida nas variáveis de ambiente (process.env.PORT). Caso não exista, utiliza a porta 3000.

const app = express()//Aqui estamos criando uma instância do Express
//A partir de app, podemos configurar rotas, middlewares e iniciar o servidor.

app.use('/', rotas)
/*
O método use() registra um middleware na aplicação.

Nesse caso, estamos dizendo: Todas a requisições que começarem com / poderão ser encaminhadas para o módulo rotas.
*/

app.get('/{*splat}',(req,res)=>{
    res.send('CFB Cursos')
})
/*
- app.get(): recebe requisições HTTP do tipo GET.
- /{*splat}: padrão que captura caminhos, inclusive a raiz /.
- req: contém informações da requisição.
- res: permite enviar uma resposta ao cliente.
- res.send(): envia uma resposta.

Atenção: essa rota funciona como alternativa quando nenhuma rota anterior corresponde à requisição.
*/

app.listen(porta,()=>{console.log('Rodando')})
/*
. app.listen(): coloca a aplicação para escutar requisições
. porta: define a porta utilizada
. ()=>{}: função de callback executada quando o servidor começa a escutar
*/



