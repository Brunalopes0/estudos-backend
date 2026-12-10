import fastify from "fastify";

const server = fastify();

const tarefas = [
    'Estudar JavaScript',
    'Estudar SQL',
    'Praticar Fastify'
]

// ENVIANDO UMA RESPOSTA PARA A URL PADRÃO "/"
server.get('/tarefas', (req,res) => {
    try {
        res.send(tarefas)
    } catch (error) {
        res.json({error : error})
    }
})

// ADICIONANDO NOVAS TAREFAS DE ACORDO COM A URL
server.post('/tarefas', (req, res) => {
    try {
        const { Novoitem } = req.body
        tarefas.push(Novoitem)
        res.send(tarefas)
    } catch (error) {
        res.json({ error: error})
    }
})

// ATUALIZANDO UM DADO
server.put('/tarefas/:item', (req, res) => {
    try {
        const { novoitem } = req.body
        tarefas[req.params.item] = novoitem
        res.send(tarefas)
    } catch (error) {
        res.json({error : error})
    }
})

server.delete('/tarefas/:id', (req,res) => {
    try {
        tarefas.splice(Number(req.params.id), 1)
        res.send(tarefas)
    } catch (error) {
        res.json({error : error})
    }
})

server.listen({ port:3000 }, () => {
    console.log("servidor ligado")
})