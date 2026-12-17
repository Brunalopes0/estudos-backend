export const body_schemas ={
    type: 'object',
    required: ['id_escola', 'nome_turma'],
    properties:{
        id_escola:{
            type: 'number',
            minimum:1
        },
        nome_turma: {
            type: 'string',
            minLength: 1,
            maxLength: 100
        } 
    }
}

export const body_update_schemas = {
    type: 'object',
    required: ['nome_turma'],
    properties: {
        nome_turma: {
            type: 'string',
            minLength: 1,
            maxLength: 100
        }
    }
}

export const params_schemas = {
    type: 'object',
    required: ['id'],
    properties:{ 
        id: {
            type: 'number',
            minimum: 1
        }
    }
}