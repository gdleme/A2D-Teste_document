# Contact

## Requisição POST para enviar um e-mail ao suporte

Endpoint: POST `/contact`

### Descrição

Esta solicitação possibilita que o usuário entre em contato com o suporte da aplicação.

### Parâmetros de URL

- `name` (obrigatório): Nome completo do usuário.
- `email` (obrigatório): Endereço de e-mail do usuário para fins de contato com o suporte.
- `message` (obrigatório): Descrição detalhada do assunto a ser tratado com o suporte.

### Exemplo de Requisição

```http
POST /contact
```

### Exemplo de corpo da Requisição

```json
{ 
  "name": "John Doe",
  "email": "johndoe@example.com",
  "message": "Hello, world!"
}
```

### Resposta de Sucesso (200 OK)

```json
{}
```

### Possíveis Erros

- **400 Bad Request** Erro no envio de email.
- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
