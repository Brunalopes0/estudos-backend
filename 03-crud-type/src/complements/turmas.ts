import { server } from "../server";
import { banco } from "../database";


server.post('/turmas', async (req, res) => {
    try {
        const { id_escola } = req.body as { id_escola: string }
        const { nome_turma } = req.body as { nome_turma: string }
        const num_id_escola = Number(id_escola)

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
        return res.status(201).send({mensagem: resultado})
    } catch (error) {
        console.error(error)
        res.status(501).send({mensagem : "Erro ao mostrar os dados da turma"})
    }
})