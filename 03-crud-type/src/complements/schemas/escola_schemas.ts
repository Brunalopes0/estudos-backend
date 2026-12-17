export const body_schemas = {
    type: 'object',
    required: ['nome'],
    properties: {
        nome: {
            type: 'string',
            minLength: 1,
            maxLength: 100
        }
    } 
}

export const params_schemas = {
    type: 'object',
    required: ['id'],
    properties: {
        id: {
            type: 'number',
            minimum: 1
        }
    }
} 