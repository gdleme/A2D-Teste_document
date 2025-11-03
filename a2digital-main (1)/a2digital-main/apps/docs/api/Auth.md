# Auth

## Requisição POST para login de um usuário

Endpoint: POST `/auth/login`

### Descrição

Esta requisição permite o login de um usuário. O usuário fornece o email cadastrado no sistema, que, por sua vez gera um token e envia por email um link de autenticação para acesso a plataforma.

### Parâmetros de URL

- `email` (obrigatório): Email de acesso ao sistema.

### Exemplo de Requisição

```http
POST /auth/login
```

### Exemplo de corpo da Requisição

```json
{
  "email": "any_email@email.com"
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "token": "Bearer any-jwt-token"
}
```

### Possíveis Erros

- **400 Bad Request** Erro na geração de token, na decodificação do token ou por token inválido fornecido.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Usuário com email especificado não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para autenticação de um usuário

Endpoint: GET `/auth/authenticate`

### Descrição

Esta requisição permite a autenticação de um usuário. O usuário acessa o link disponibilizado por email para acesso ao sistema, que, por sua vez verifica a validade do token e permite o acesso as funcionalidades de acordo com as suas permissões.

### Parâmetros de URL

- `token` (obrigatório): Token jwt de acesso ao sistema.

### Exemplo de Requisição

```http
GET /auth/authenticate?token=Bearer%20any-jwt-token
```

### Resposta de Sucesso (200 OK)

```json
{
  "type": "Bearer",
  "token": "token",
  "expires_at": "2023-01-02T00:00:00.000Z",
  "refresh_token": "refresh_token"
}
```

### Possíveis Erros

- **400 Bad Request** Erro na geração de token, na decodificação do token ou por token inválido fornecido.
- **401 Unauthorized:** Falha na autenticação.
- **404 Not Found:** Usuário com email especificado não foi encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição POST para Atualizar Token de Acesso

Endpoint: POST `/auth/refresh`

### Descrição

Esta requisição permite atualizar um token de acesso expirado usando um token de atualização válido. O token de atualização é verificado, e se for válido, um novo token de acesso é gerado e retornado na resposta.

### Parâmetros de URL

- `refresh_token` (obrigatório): Token de atualização a ser verificado.

### Exemplo de Requisição

```http
POST /auth/refresh
```

### Exemplo de corpo da Requisição

```json
{
  "refresh_token": "refresh_token"
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "token": "token"
}
```

### Possíveis Erros

- **401 Unauthorized:** Assinatura inválida, token expirado ou erro na verificação do token.
- **404 Not Found:** Usuário não encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição POST para Desconectar Usuário

Endpoint: POST `/auth/disconnect`

### Descrição

Esta requisição permite desconectar um usuário, invalidando o token de autenticação associado ao usuário. O usuário deve fornecer o token atual associado à sua conta para realizar a desconexão.

### Parâmetros de URL

- `token` (obrigatório): Token de autenticação associado ao usuário que deseja desconectar.

### Exemplo de Requisição

```http
POST /auth/disconnect
```

### Exemplo de corpo da Requisição

```json
{
  "token": "token"
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "message": "user disconnected"
}
```

### Possíveis Erros

- **409 Conflict**: Token inválido.
- **404 Not Found:** Usuário não encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
