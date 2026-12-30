const http=require('http')
/*
. require() importa um módulo
. 'http' é um módulo nativo do Node.js
. http recebe as funcionalidades desse módulo
*/
const porta=process.env.PORT
/*
. process representa o processo que está executando o Node.js
. env contém variáveis de ambiente
. PORT é uma variável de ambiente que pode armazenar a porta do servidor.
*/

const servidor = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'})
    res.end('CFB Cursos')
})
/*
. http.createServer() cria um servidor HTTP
. req representa a requisição recebida
. res representa a resposta que será enviada ao cliente
. statusCode = 200 indica que a requisição foi atendida com sucesso
. writeHead() define o cabeçalho da resposta HTTP
. end() finaliza a resposta e envia o conteúdo
*/

servidor.listen(porta || 3000,()=>{console.log('Servidor rodando')})

/*
porta || 3000

Significa:
- Se porta possuir um valor válido, utiliza esse valor.
- Caso contrário, utiliza a porta 3000.
O listen() coloca o servidor para escutar requisições naquela porta.
*/


