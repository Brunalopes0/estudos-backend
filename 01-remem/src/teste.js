// TESTAR O ADICIONAR
fetch('http://localhost:3000/tarefas', {
    method: 'POST',
     headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        Novoitem: 'Estudar diagramas da UML'
    })
})
.then(res => res.json())
.then(dados => console.log(dados))
.catch(erro => console.log(erro))

// TESTAR O ATUALIZAR
fetch('http://localhost:3000/frutas/2', {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        novoitem: 'Maçã'
    })
})
.then(res => res.json())
.then(dados => console.log(dados))
.catch(erro => console.log(erro))

// TESTAR O DELETE
fetch('http://localhost:3000/frutas/1', {
    method: 'DELETE'
})
.then(res => res.json())
.then(dados => console.log(dados))
.catch(erro => console.log(erro))