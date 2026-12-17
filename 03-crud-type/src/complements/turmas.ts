import { server } from "../server";
import { banco } from "../database";
import { body_schemas } from "./schemas/turmas_schemas";
import { params_schemas } from "./schemas/turmas_schemas";
import { body_update_schemas } from "./schemas/turmas_schemas";

server.post('/turmas', {
    schema:{
        body: body_schemas
    }
},async (req, res) => {
    try {
        const { id_escola } = req.body as { id_escola: number }
        const { nome_turma } = req.body as { nome_turma: string }

        const [novos_dados] = await banco.query(
            "INSERT INTO turma (id_escola, nome_turma) VALUES (?,?)",
            [id_escola, nome_turma]

        )
        return res.status(201).send({mensagem: "turma cadastrada", novos_dados})
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "Erro ao adicionar os dados" })
    }
})

server.get('/turmas', async(req, res) => {
    try {
        const [resultado] = await banco.query(
            "SELECT * FROM turma"
        )
        return res.status(201).send(resultado)
    } catch (error) {
        console.error(error)
        res.status(501).send({mensagem : "Erro ao mostrar os dados da turma"})
    }
})
server.get("/turmas/alunos", async(req, res) => {
    try {
        const [resultado] = await banco.query(
            "SELECT alunos.nome, alunos.idade, alunos.media, turma.nome_turma as turma FROM alunos INNER JOIN turma ON alunos.id_turma = turma.id"
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(501).send({mensagem: "Erro ao buscar os daods"})
    }
})


server.put('/turmas/:id', {
    schema: {
        body: body_update_schemas, 
        params: params_schemas
    }
},async (req, res) => {
    try {
        const { id } = req.params as {id:number}
        const { nome_turma } = req.body as {nome_turma : string}

        // const num_id = Number(id)
        const [resultado] = await banco.query(
            "UPDATE turma SET nome_turma = ? where id = ?",
            [ nome_turma, id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({mensagem: "Erro ao atualizar os dados"})
    }
})

server.delete('/turmas/:id', {
    schema:{
        params: params_schemas
    }
},async (req, res) =>{
    try {
      const {id} = req.params as { id:number }
      
      const [resultado] = await banco.query(
        "DELETE FROM turma where id = ?",
        [id]
      )
      res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({mensagem: "Erro ao deletar o dado"})
    }
})