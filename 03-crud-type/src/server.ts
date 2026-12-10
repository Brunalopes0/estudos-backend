import Fastify from 'fastify'
import fastifyCors from '@fastify/cors'

export const server = Fastify()

server.register(fastifyCors, {
    origin: "*"
});

// server.get("/", (req, res) => {
//     res.send("HELLO WORLD!")
// })
