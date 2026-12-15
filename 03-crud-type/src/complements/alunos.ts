import { banco } from "../database";
import { server } from "../server";

server.post('/alunos', {
    schema: {
        body: {
            type: 'object',
            required: ['id_turma', 'nome_aluno', 'idade_aluno', 'media_aluno'],
            properties: {
                id_turma: {
                    type: 'integer'
                },
                nome_aluno: {
                    type: 'string',
                    minLength: 3,
                    maxLength: 100
                },
                idade_aluno: {
                    type: 'integer',
                    minimum: 5
                },
                media_aluno: {
                    type: 'number',
                    minimum: 0,
                    maximum: 10
                }
            }
        }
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

server.put('/alunos', {
    schema: {
        body: {
            type: 'object',
            required: ['id_turma', 'nome', 'idade', 'media', 'id'],
            properties: {
                id_turma: {
                    type: 'number',
                    minimum: 1
                },
                nome: {
                    type: 'string',
                    minLength: 3,
                    maxLength: 100
                },
                idade: {
                    type: 'number',
                    minimum: 3,
                    maximum: 100
                },
                media: {
                    type: 'number',
                    minimum: 0,
                    maximum: 10
                },
                id: {
                    type: 'number',
                    minimum: 1
                }
            }
        }
    }
}, async (req, res) => {
    try {
        const { id_turma, nome, idade, media, id } = req.body as { id_turma: number, nome: string, idade: number, media: number, id: number }
        const [resultado] = await banco.query(
            "UPDATE alunos SET id_turma=?, nome =?, idade =?, media=? WHERE id= ?",
            [id_turma, nome, idade, media, id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: 'erro ao adicionar os dados' })
    }
})

// server.delete('/alunos', {
//     schema: {
//         body: {
//             type: 'object',
//             required: ['id'],
//             properties: {
//                 id: { type: 'number', minimum: 1 }
//             }
//         }
//     }
// }, async (req, res) => { // <-- Faltava a vírgula antes do async
//     try {
//         const { id } = req.body as { id: number }
//         const [resultado] = await banco.query(
//             "DELETE FROM alunos WHERE id = ?",
//             [id]
//         )
//         res.send(resultado)
//     } catch (error) {
//         console.error(error)
//         res.status(500).send({ mensagem: 'erro ao deletar os dados' })
//     }
// })