import { banco } from "../database";
import { server } from "../server";

server.post('/alunos', async (req, res) => {
    try {
       const {id_turma} = req.body as {id_turma:string}
       const {nome_aluno} = req.body as {nome_aluno:string}
       const {idade_aluno} = req.body as {idade_aluno:string}
       const {media_aluno} = req.body as {media_aluno:string} 
       
       const [resultado] = await banco.query(
        "INSERT INTO alunos (id_turma, nome, idade, media) VALUES (?,?,?,?)",
        [id_turma, nome_aluno, idade_aluno, media_aluno]
       )
       res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(501).send({mensagem: "Erro ao adicionar os dados"})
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
       res.status(501).send({mensagem: "Erro ao consultar os dados alunos"})  
    }
})