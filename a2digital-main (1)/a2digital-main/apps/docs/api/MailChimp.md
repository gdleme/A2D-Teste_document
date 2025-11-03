# MailService

O `MailService` é um serviço para enviar mensagens de e-mail usando a API do Mailchimp Transactional.

## Métodos

### `send({ subject, text, to }): Promise<SendMessageResponse[]>`

Este método envia mensagens de e-mail com base nos parâmetros fornecidos.

#### Parâmetros

- `subject` (string): O assunto da mensagem de e-mail.
- `text` (string): O corpo de texto da mensagem de e-mail.
- `to` (ReceiverType[]): Uma matriz de objetos que contêm informações sobre os destinatários, incluindo o e-mail e o tipo.

#### Exemplo de uso

```typescript
const requestProps: SendMessageRequestProps = {
  subject: 'Assunto do e-mail',
  text: 'Corpo do e-mail',
  to: [
    {
      email: 'destinatario1@example.com',
      type: 'to',
    },
    {
      email: 'destinatario2@example.com',
      type: 'to',
    },
  ],
};

const response = await mailService.send(requestProps);
console.log(response);
```
