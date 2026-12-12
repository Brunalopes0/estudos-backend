import { banco } from '../database';
import { server } from '../server';

server.post("/", async (req, res) => {
    try {
        const { nome } = req.body as { nome: string };

        const [resultado] = await banco.query(
            "INSERT INTO TurmasEscola (nome) VALUES (?)",
            [nome]
        );

        return res.status(201).send({ mensagem: "Escola criada", resultado });
    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: "Erro ao criar escola" });
    }
})

server.get("/escolas", async (req, res) => {
    try {
        const [resultado] = await banco.query(
            "SELECT * FROM TurmasEscola"
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        return res.send("Erro ao mostrar os dados" )
    }
})

server.get('/escolas/turmas/alunos', async (req, res) => {
    try {
        const [resultado] = await banco.query(
            "SELECT TurmasEscola.nome as Escola, turma.nome_turma as turma, alunos.nome FROM alunos INNER JOIN turma ON alunos.id_turma = turma.id INNER JOIN TurmasEscola on turma.id_escola = TurmasEscola.id"
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        return res.send("Erro ao consultar os dados.")
    }
})

server.delete("/escolas/:id", async (req, res) => {
    try {
        const { id } = req.params as { id: string };

        const [resultado] = await banco.query(
            "DELETE from TurmasEscola where id = ?",
            [id]
        )

        res.send(resultado)
    } catch (error) {
        console.error(error)
        return res.status(500).send({ mensagem: "Erro ao deletar o item" })
    }
})

server.put("/escolas/:id/:nome", async (req, res) => {
    try {
        const { id } = req.params as { id: string }
        const { nome } = req.params as { nome: string }

        const [resultado] = await banco.query(
            "UPDATE TurmasEscola set nome = ? where id = ? ",
            [nome, id]
        )

        res.send(resultado)
    } catch (error) {
        console.error(error)
        return res.status(500).send({ mensagem: "Erro ao atualizar os dados" })
    }
})
