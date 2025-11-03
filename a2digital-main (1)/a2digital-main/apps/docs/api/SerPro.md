# SerProService

O `SerProService` é um serviço responsável por interagir com a API do Serpro para obter informações de uma empresa com base no seu CNPJ.

## Métodos

### `execute(cnpj: string): Promise<Company>`

Este método realiza uma chamada à API do Serpro para obter informações de uma empresa com base no seu CNPJ.

#### Parâmetros

- `cnpj` (string): CNPJ da empresa para obter informações.

#### Retorno

Retorna uma `Promise` que resolve para um objeto `Company` que representa as informações da empresa.

## Exemplo de Uso

```typescript
class exampleClass {
  constructor(private serProService: SerProService) {}

  async exampleMethod() {
    return this.serProService.execute('123123123'); // CNPJ example
  }
}
```

Neste exemplo, é demonstrado como usar o método execute para obter informações de uma empresa com base no CNPJ.

Observações
Certifique-se de configurar a variável de ambiente SERPRO_API_URL com a URL correta da API do Serpro.
O token de autorização (Bearer token) também deve ser configurado corretamente para autenticação na API do Serpro.
