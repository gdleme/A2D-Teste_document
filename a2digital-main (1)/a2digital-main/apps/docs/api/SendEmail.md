# Send Email

## Requisição POST para Envio de E-mail de Contato

Endpoint: POST `/send-email`

### Descrição

Esta solicitação permite enviar um e-mail de contato para um destinatário específico com base nos dados fornecidos.

### Parâmetros de URL

- `name` (obrigatório): Nome do remetente.
- `emailFrom` (obrigatório): Endereço de e-mail do remetente.
- `emailTo` (obrigatório): Endereço de e-mail do destinatário.
- `message` (obrigatório): Mensagem a ser enviada.

### Exemplo de Requisição

```http
POST /send-email
```

### Exemplo de corpo da Requisição

```json
{
  "name": "Nome do Remetente",
  "emailFrom": "remetente@example.com",
  "emailTo": "destinatario@example.com",
  "message": "Conteúdo da mensagem de contato."
}
```

### Resposta de Sucesso (200 OK)

A resposta indica que o e-mail foi enviado com sucesso.

### Possíveis Erros

- **400 Bad Request** Erro no envio de email.
- **401 Unauthorized:** Falha na autenticação.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
