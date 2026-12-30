const http = require('http')
/*
- require() importa um módulo.
- 'http' é um módulo nativo do Node.js.
- Ele permite criar servidores e trabalhar com requisições HTTP.
*/

http.createServer((requisicao,resposta)=>{

    /*
    - createServer() cria um servidor HTTP.
    - requisicao representa o que o cliente está solicitando.
    - resposta representa o que o servidor vai devolver ao cliente.
    - A função é executada quando chega uma requisição.
    */

    resposta.writeHead(200,{
        'Content-Type':'text/plain'
    })
    /*
    - writeHead() define o cabeçalho da resposta.
    - 200 significa que a requisição foi realizada com sucesso.
    - Content-Type informa o tipo de conteúdo enviado.
    - text/plain significa texto simples.
    */

    resposta.write('CFB Cursos\n')//conteúdo que será enviado ao cliente.
    resposta.end()//Finaliza a resposta HTTP.
}).listen(1337)

//- listen(1337) coloca o servidor para escutar na porta 1337.
//- É nessa porta que o cliente poderá acessar o servidor.


