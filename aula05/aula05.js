const http = require('http')
const fs = require('fs')//importando o módulo fs e armazenando suas funcionalidades na constante fs.

/*
fs significa File System (sistema de arquivos), ele é um módulo nativo do Node.js que permite manipular arquivos e pastas.

Com ele podemos:
- Ler arquivos.
- Criar arquivos.
- Escrever conteúdos em arquivos.
- Excluir arquivos.
- Renomear arquivos.
*/

const porta = process.env.PORT

const server = http.createServer((req,res)=>{
    fs.readFile('site.html',(err, arquivo)=>{
        
        //O método readFile() serve para ler o conteúdo de um arquivo.
        //Nesse caso, o Node.js procurará o arquivo site.html no diretório de trabalho atual.
        //(err, arquivo): é uma função de callback, que será executada quando a leitura terminar. Ela recebe dois parâmetros:
        // .err Contém informações sobre um possível erro.
        // .arquivo Contém o conteúdo lido do arquivo.

        //Por exemplo, se o arquivo não existir, err receberá informações sobre o erro.

        //Se a leitura funcionar, arquivo receberá o conteúdo do HTML em formato de Buffer (dados binários).
        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(arquivo)
        return res.end()
    })
})

server.listen(porta || 3000,()=>{console.log('Servidor rodando')})

