# UserService

Este serviço é responsável pela criação de usuários e pela criação das relações de usuário com os departamentos de uma empresa.

## Método: create

Cria um novo usuário e estabelece a relação com os departamentos da empresa.

### Parâmetros

- `departmentIds` (array de strings): IDs dos departamentos aos quais o usuário pertencerá.
- `email` (string): Endereço de e-mail do usuário.
- `name` (string): Nome do usuário.
- `role` (string): Cargo ou função do usuário.

### Comportamento

1. Verifica se o domínio do e-mail pertence a um domínio específico (A2) ou é um domínio CUSTOMER.
2. Verifica se o e-mail já está registrado para outro usuário. Se sim, lança uma exceção de BadRequestException.
3. Cria um novo usuário com o e-mail, nome e tipo (A2 ou CUSTOMER) fornecidos.
4. Recupera os IDs dos departamentos com base nos `departmentIds`.
5. Cria uma relação do usuário com os departamentos da empresa.

### Exemplo de Uso

```typescript
class example {
  constructor(private userService: UserService) {}

  async execute() {
    const userInput: UserCreateInput = {
      departmentIds: ['id_departamento1', 'id_departamento2'],
      email: 'usuario@exemplo.com',
      name: 'Nome do Usuário',
      role: 'Cargo do Usuário',
    };

    const newUser: User = await userService.create(userInput);
    return newUser;
  }
}
```
