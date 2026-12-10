import fastify from "fastify";

const server = fastify();

const dados = ['Acerola', 'Banana', 'Uva', 'Laranja']

server.get('/', (req, res) => {
    res.send("oi")
})

// READ - LER
server.get('/frutas', (req, res) => {
    try {
        res.send(dados)
    } catch (error) {
        res.json({ error: error })
    }
})

// ADD - ADICIONAR
server.post('/vendas', (req, res) => {
    try {
        dados.push('Melancia')
        res.send(dados)
    } catch (error) {
        res.json({ error: error })
    }
})

// UPDATE - ATUALIZER
server.put('/frutas/:item', (req, res) => {
    try {
        const { novoitem } = req.body;
        dados[req.params.item] = novoitem
        res.send(dados)
    } catch (error) {
        res.json({ error: error })
    }
})

// DELETE - REMOVER
server.delete('/frutas/:item', (req, res) => {
    try {
        dados.splice(Number(req.params.item), 1);

        res.send(dados);

    } catch (error) {
        res.json({ error: error });
    }
});

server.listen({ port: 3000 }, () => {
    console.log('servidor on!');
});
