import { banco } from "../database";
import { server } from "../server";
import { alunos_Schema } from "./schemas/alunos_schemas";
import { alunos_params } from "./schemas/alunos_schemas";

server.post('/alunos', {
    schema: {
        body: alunos_Schema
    }

}, async (req, res) => {
    try {
        const { id_turma, nome_aluno, idade_aluno, media_aluno } = req.body as { id_turma: number, nome_aluno: string, idade_aluno: number, media_aluno: number }

        const [resultado] = await banco.query(
            "INSERT INTO alunos (id_turma, nome, idade, media) VALUES (?,?,?,?)",
            [id_turma, nome_aluno, idade_aluno, media_aluno]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(501).send({ mensagem: "Erro ao adicionar os dados" })
    }
})


server.get('/alunos', async (req, res) => {
    try {
        const [resultado] = await banco.query(
            "SELECT * FROM alunos"
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(501).send({ mensagem: "Erro ao consultar os dados alunos" })
    }
})

server.put('/alunos/:id', {
    schema: {
        body: alunos_Schema,
        params: alunos_params
    }
}, async (req, res) => {
    try {
        const { id_turma, nome_aluno, idade_aluno, media_aluno} = req.body as { id_turma: number, nome_aluno: string, idade_aluno: number, media_aluno: number }
        const { id } = req.params as {id:number}
        const [resultado] = await banco.query(
            "UPDATE alunos SET id_turma=?, nome =?, idade =?, media=? WHERE id= ?",
            [id_turma, nome_aluno, idade_aluno, media_aluno, id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: 'erro ao adicionar os dados' })
    }
})

server.delete('/alunos/:id', {
    schema: {
        params: alunos_params
    }
}, async (req, res) => { 
    try {
        const { id } = req.params as { id: number }
        const [resultado] = await banco.query(
            "DELETE FROM alunos WHERE id = ?",
            [id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: 'erro ao deletar os dados' })
    }
})