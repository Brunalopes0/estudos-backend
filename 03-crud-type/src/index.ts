import { server } from "./server";
import "../src/complements/escola";
import "../src/complements/turmas";
import "../src/complements/alunos"


server.listen({ port: 3000 }, () => {
    console.log("servidor ligado")
})