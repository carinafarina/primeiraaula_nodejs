
// Importamos o express
const express = require ("express")

// Criando uma aplicação express, aqui estamos inicializando o nosso servidor. 
const app = express()
const PORT = 3000
// "/" significa rota principal (http://localhost:3000/)
app.get("/" ,(req, res) => {

    //req = request seria a requisição (dados enviados pelo cliente)
    //res = response (resposta que vamos enviar)
    res.send("Olá Mundo!")

} ) 
// Listen é responsavel para rodar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})