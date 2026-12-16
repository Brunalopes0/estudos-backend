export const alunos_Schema = {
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
            type: 'number',
            minimum: 3,
            maximum: 100
        },
        media_aluno: {
            type: 'number',
            minimum: 0,
            maximum: 10
        }
    }
}

export const alunos_params = {
    type: 'object',
    required: ['id'],
    properties: {
        id: { type: 'number', minimum: 1 }
    }

}