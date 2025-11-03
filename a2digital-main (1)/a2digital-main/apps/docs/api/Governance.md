# Governança

## Requisição POST para criar uma nova Governança

Endpoint: POST `/corporate/governance/`

### Descrição

Esta requisição permite a criação de uma nova governança com base nos dados fornecidos. A rota é responsável por integrar informações sobre uma empresa, realizar verificações e criar um registro de governança associado. O fluxo de criação inclui a obtenção do cliente NetOffice, a verificação de existência de governança, a consulta de dados da empresa no Serpro, a obtenção de informações de país, estado e cidade, a obtenção de status de CNPJ, CNAEs e tipo de empresa, o mapeamento de administradores e a criação efetiva da governança.

### Parâmetros de Requisição

- `cnpj` (string): CNPJ da empresa associada à governança.
- `net_office_client_id` (string): ID do cliente NetOffice associado à governança.

### Exemplo de requisição

```http
POST /corporate/governance/
```

### Exemplo de Corpo da Requisição

```json
{
  "cnpj": "12345678901234",
  "net_office_client_id": "5678"
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "56768b14-9e5f-11ee-8c90-0242ac120002",
  "legal_name": "Empresa ABC",
}
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found**: Cliente NetOffice não encontrado com o ID fornecido; empresa no Serpro não encontrada com o CNPJ fornecido ou usuário não encontrado com o ID fornecido.
- **409 Conflict**: Já existe uma governança associada ao CNPJ fornecido.
- **500 Internal Server Error**: Um erro interno ocorreu no servidor.

## Requisição POST para criação em massa de Governanças

Endpoint: POST `/corporate/governance/bulk-create`

### Descrição

Esta requisição permite a criação em massa de governanças com base em um arquivo fornecido. A rota é responsável por ler os dados do arquivo, iterar sobre as linhas, e criar governanças individuais para cada entrada. O processo inclui a validação dos dados, a criação efetiva das governanças e o retorno de um resumo com o número de sucessos e quaisquer erros encontrados durante o processo.

### Parâmetros de Requisição

- `file` (multipart/form-data): Arquivo contendo os dados a serem processados. Com as colunas `ID Net Office` e `CNPJ`.

### Exemplo de requisição

```http
POST /corporate/governance/bulk-create
```

### Exemplo de Corpo da Requisição

- Formato Multipart/Form-Data: Enviar um arquivo contendo os dados de governanças.

### Resposta de Sucesso (200 OK)

```json
{
  "success": 10,
  "errors": [
    {
      "cnpj": "12345678901234",
      "error": "Já existe uma governança associada a este CNPJ"
    },
    // ... outros erros ...
  ]
}
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **400 Bad Request**: Arquivo não fornecido.
- **500 Internal Server Error**: Um erro interno ocorreu no servidor.

## Requisição POST para inclusão de dados na Governança

Endpoint: POST `/corporate/governance/:category/:governanceId`

### Descrição

Esta requisição permite a inclusão de dados na governança com base na categoria fornecida. A rota é responsável por criar registros históricos relacionados a diferentes aspectos da governança, como razão social, endereço, filiais, CNAEs, tipo jurídica, licenças, gestão, capital social, objeto social e inscrição estadual.

### Parâmetros de Requisição

- `category` (string): Categoria que determina o tipo de dados a serem incluídos na governança.
- `governanceId` (string): ID da governança associada.

<details>
<summary><h3>Exemplos de Requisição por Categoria</h3></summary>

- <details>
  <summary><strong>Razão Social</strong></summary>

  A categoria `social_reason` é usada para indicar que os dados a serem incluídos se referem a alterações na razão social e no status do CNPJ da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `legal_name` (string): O novo nome legal da empresa.
  - `cnpj_status` (string): O novo status do CNPJ.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/social_reason/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "legal_name": "Nova Empresa ABC LTDA",
    "cnpj_status": "ACTIVE"
  }
  ```

  </details>

- <details>
  <summary><strong>Endereço</strong></summary>

  A categoria `address` é usada para indicar que os dados a serem incluídos se referem a alterações no endereço da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `address` (string): O novo endereço da empresa.
  - `complement` (string): Informações adicionais sobre o endereço.
  - `zip_code` (string): O novo CEP do endereço.
  - `city_id` (number): ID da cidade associada ao endereço.
  - `state_id` (number): ID do estado associado ao endereço.
  - `country_id` (number): ID do país associado ao endereço.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/address/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "address": "Nova Rua, 123",
    "complement": "Sala 456",
    "zip_code": "12345-678",
    "city_id": 1,
    "state_id": 1,
    "country_id": 1
  }
  ```

  </details>

- <details>
  <summary><strong>Nire e Tipo de empresa</strong></summary>

  A categoria `juridical_nature` é usada para indicar que os dados a serem incluídos se referem a alterações no nire e no tipo de empresa da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `company_type` (string): O novo tipo de empresa.
  - `nire` (string): O novo NIRE (Número de Identificação do Registro de Empresa).

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/juridical_nature/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "company_type": "Sociedade Anônima",
    "nire": "123456789"
  }
  ```

  </details>

- <details>
  <summary><strong>Objeto Social</strong></summary>

  A categoria `social_purpose` é usada para indicar que os dados a serem incluídos se referem a alterações no objeto social da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `purpose` (string): O novo objeto social da empresa.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/social_purpose/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "purpose": "Produção e Comércio de Produtos Eletrônicos"
  }
  ```

  </details>

- <details>
  <summary><strong>CNAE</strong></summary>

  A categoria `cnae` é usada para indicar que os dados a serem incluídos se referem a alterações nas atividades econômicas da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `code` (string): O código da CNAE associado.
  - `title` (string): O título ou descrição da atividade econômica.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/cnae/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "code": "12345",
    "title": "Fabricação de Equipamentos Eletrônicos"
  }
  ```

  </details>

- <details>
  <summary><strong>Licenças</strong></summary>

  A categoria `licenses` é usada para indicar que os dados a serem incluídos se referem a alterações nas licenças associadas à governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `license` (string): O título ou descrição da licença.
  - `expired_at` (date): A data de expiração da licença.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/licenses/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "license": "Licença ABC",
    "expired_at": "2024-01-01T00:00:00Z"
  }
  ```

  </details>

- <details>
  <summary><strong>Capital Social</strong></summary>

  A categoria `share_capital` é usada para indicar que os dados a serem incluídos se referem a alterações no capital social da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `type` (enum): O tipo de capital social. Um enum igual a `POSITIVE` ou `NEGATIVE`.
  - `value` (number): O valor do capital social.
  - `stock` (number): O número total de ações disponíveis.
  - `holded_stock` (number): O número de ações mantidas.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/share_capital/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "type": "POSTIVE",
    "value": 100000,
    "stock": 1000,
    "holded_stock": 500
  }
  ```

  </details>

- <details>
  <summary><strong>Filiais</strong></summary>

  A categoria `branches` é usada para indicar que os dados a serem incluídos se referem a informações sobre as filiais da governança.

  <h5>Campos da Requisição</h5>

  - `cnpj` (string): O CNPJ da filial.
  - `nire` (string): O NIRE (Número de Identificação do Registro de Empresa) da filial.
  - `constitution_at` (date): A data de constituição da filial.
  - `registration_at` (date): A data de registro da filial.
  - `address` (string): O endereço da filial.
  - `complement` (string): Informações adicionais sobre o endereço.
  - `city_id` (number): O ID da cidade associada à filial.
  - `zip_code` (string): O CEP do endereço da filial.
  - `activities` (string): As atividades realizadas pela ramificação.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/branches/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "cnpj": "12345678901234",
    "nire": "54321",
    "constitution_at": "2023-01-01T12:00:00Z",
    "registration_at": "2023-01-02T12:00:00Z",
    "address": "Av. de Tal, 123",
    "complement": "Sala 101",
    "city_id": 456,
    "zip_code": "12345-678",
    "activities": "Comércio de Produtos Eletrônicos"
  }
  ```

  </details>

- <details>
  <summary><strong>Titularidade e Gestão</strong></summary>

  A categoria `management` é usada para indicar que os dados a serem incluídos se referem a informações sobre a administração da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `name` (string): O nome do administrador.
  - `cnpj` (string): O CNPJ do administrador.
  - `leave_date` (date, opcional): A data em que o administrador deixou o cargo (opcional).
  - `term_start_date` (date, opcional): A data de início do termo do administrador (opcional).
  - `term_end_date` (date, opcional): A data de término do termo do administrador (opcional).
  - `profile` (string): O perfil do administrador.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/management/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "name": "João Silva",
    "cnpj": "12345678901234",
    "leave_date": "2023-05-01T12:00:00Z",
    "term_start_date": "2023-01-01T12:00:00Z",
    "term_end_date": "2023-12-31T12:00:00Z",
    "profile": "Diretor Executivo"
  }
  ```

  </details>

- <details>
  <summary><strong>Registro Estadual</strong></summary>

  A categoria `state_registration` é usada para indicar que os dados a serem incluídos se referem a informações sobre o registro estadual da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `state_registration` (string): O número de registro estadual da empresa.
  - `status` (string): O status do registro estadual.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/state_registration/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "state_registration": "123456789",
    "status": "Ativo"
  }
  ```

  </details>

</details>

### Resposta de Sucesso (201 Created)

Não há corpo na resposta em caso de sucesso.

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **400 Bad Request**: Parâmetros obrigatórios ausentes ou inválidos no corpo da solicitação.
- **404 Not Found**: Governança ou usuário não encontrados com os IDs fornecidos.
- **500 Internal Server Error**: Um erro interno ocorreu no servidor.

## Requisição PUT para Atualizar Campos de Histórico

Endpoint: PUT `/corporate/governance/:category/:governanceId`

### Descrição

Esta requisição permite a atualização de campos específicos nos registros históricos de uma governança. A rota identifica a categoria da atualização com base nos parâmetros da URL, como o tipo de ação a ser executado (e.g., alteração de razão social, atualização de endereço). Os dados fornecidos na requisição são utilizados para realizar a atualização correspondente no histórico.

### Parâmetros de Requisição

- `category` (string): Categoria que especifica o tipo de atualização a ser realizada.
- `governanceId` (string): ID da governança associada aos registros históricos.

### Exemplo da Requisição

```http
POST /corporate/governance/social_reason/4d65ef6e-9b9b-41d8-a77d-436cec14449a
```

<details>
<summary><h3>Exemplos de Requisição por Categoria</h3></summary>

- <details>
  <summary><strong>Razão Social</strong></summary>

  A categoria `social_reason` é usada para indicar que os dados a serem editados se referem a alterações na razão social e no status do CNPJ da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `legal_name` (string): O novo nome legal da empresa.
  - `cnpj_status` (string): O novo status do CNPJ.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/social_reason/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "legal_name": "Nova Empresa ABC LTDA",
    "cnpj_status": "ACTIVE"
  }
  ```

  </details>

- <details>
  <summary><strong>Endereço</strong></summary>

  A categoria `address` é usada para indicar que os dados a serem editados se referem a alterações no endereço da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `address` (string): O novo endereço da empresa.
  - `complement` (string): Informações adicionais sobre o endereço.
  - `zip_code` (string): O novo CEP do endereço.
  - `city_id` (number): ID da cidade associada ao endereço.
  - `state_id` (number): ID do estado associado ao endereço.
  - `country_id` (number): ID do país associado ao endereço.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/address/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "address": "Nova Rua, 123",
    "complement": "Sala 456",
    "zip_code": "12345-678",
    "city_id": 1,
    "state_id": 1,
    "country_id": 1
  }
  ```

  </details>

- <details>
  <summary><strong>Nire e Tipo de empresa</strong></summary>

  A categoria `juridical_nature` é usada para indicar que os dados a serem editados se referem a alterações no nire e no tipo de empresa da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `company_type` (string): O novo tipo de empresa.
  - `nire` (string): O novo NIRE (Número de Identificação do Registro de Empresa).

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/juridical_nature/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "company_type": "Sociedade Anônima",
    "nire": "123456789"
  }
  ```

  </details>

- <details>
  <summary><strong>Objeto Social</strong></summary>

  A categoria `social_purpose` é usada para indicar que os dados a serem editados se referem a alterações no objeto social da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `purpose` (string): O novo objeto social da empresa.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/social_purpose/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "purpose": "Produção e Comércio de Produtos Eletrônicos"
  }
  ```

  </details>

- <details>
  <summary><strong>CNAE</strong></summary>

  A categoria `cnae` é usada para indicar que os dados a serem editados se referem a alterações nas atividades econômicas da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `code` (string): O código da CNAE associado.
  - `title` (string): O título ou descrição da atividade econômica.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/cnae/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "code": "12345",
    "title": "Fabricação de Equipamentos Eletrônicos"
  }
  ```

  </details>

- <details>
  <summary><strong>Licenças</strong></summary>

  A categoria `licenses` é usada para indicar que os dados a serem editados se referem a alterações nas licenças associadas à governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `license` (string): O título ou descrição da licença.
  - `expired_at` (date): A data de expiração da licença.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/licenses/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "license": "Licença ABC",
    "expired_at": "2024-01-01T00:00:00Z"
  }
  ```

  </details>

- <details>
  <summary><strong>Capital Social</strong></summary>

  A categoria `share_capital` é usada para indicar que os dados a serem editados se referem a alterações no capital social da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `type` (enum): O tipo de capital social. Um enum igual a `POSITIVE` ou `NEGATIVE`.
  - `value` (number): O valor do capital social.
  - `stock` (number): O número total de ações disponíveis.
  - `holded_stock` (number): O número de ações mantidas.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/share_capital/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "type": "POSTIVE",
    "value": 100000,
    "stock": 1000,
    "holded_stock": 500
  }
  ```

  </details>

- <details>
  <summary><strong>Filiais</strong></summary>

  A categoria `branches` é usada para indicar que os dados a serem editados se referem a informações sobre as filiais da governança.

  <h5>Campos da Requisição</h5>

  - `cnpj` (string): O CNPJ da filial.
  - `nire` (string): O NIRE (Número de Identificação do Registro de Empresa) da filial.
  - `constitution_at` (date): A data de constituição da filial.
  - `registration_at` (date): A data de registro da filial.
  - `address` (string): O endereço da filial.
  - `complement` (string): Informações adicionais sobre o endereço.
  - `city_id` (number): O ID da cidade associada à filial.
  - `zip_code` (string): O CEP do endereço da filial.
  - `activities` (string): As atividades realizadas pela ramificação.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/branches/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "cnpj": "12345678901234",
    "nire": "54321",
    "constitution_at": "2023-01-01T12:00:00Z",
    "registration_at": "2023-01-02T12:00:00Z",
    "address": "Av. de Tal, 123",
    "complement": "Sala 101",
    "city_id": 456,
    "zip_code": "12345-678",
    "activities": "Comércio de Produtos Eletrônicos"
  }
  ```

  </details>

- <details>
  <summary><strong>Titularidade e Gestão</strong></summary>

  A categoria `management` é usada para indicar que os dados a serem editados se referem a informações sobre a administração da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `name` (string): O nome do administrador.
  - `cnpj` (string): O CNPJ do administrador.
  - `leave_date` (date, opcional): A data em que o administrador deixou o cargo (opcional).
  - `term_start_date` (date, opcional): A data de início do termo do administrador (opcional).
  - `term_end_date` (date, opcional): A data de término do termo do administrador (opcional).
  - `profile` (string): O perfil do administrador.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/management/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "name": "João Silva",
    "cnpj": "12345678901234",
    "leave_date": "2023-05-01T12:00:00Z",
    "term_start_date": "2023-01-01T12:00:00Z",
    "term_end_date": "2023-12-31T12:00:00Z",
    "profile": "Diretor Executivo"
  }
  ```

  </details>

- <details>
  <summary><strong>Registro Estadual</strong></summary>

  A categoria `state_registration` é usada para indicar que os dados a serem editados se referem a informações sobre o registro estadual da governança.

  <h5>Campos da Requisição</h5>

  - `operated_at` (date): A data em que a alteração está ocorrendo.
  - `state_registration` (string): O número de registro estadual da empresa.
  - `status` (string): O status do registro estadual.

  <h5>Exemplo da Requisição</h5>

  ```http
  POST /corporate/governance/state_registration/4d65ef6e-9b9b-41d8-a77d-436cec14449a
  ```

  <h5>Exemplo de corpo da Requisição</h5>

  ```json
  {
    "operated_at": "2023-01-01T12:00:00Z",
    "state_registration": "123456789",
    "status": "ACTIVE"
  }
  ```

  </details>

</details>

### Resposta de Sucesso (204 No Content)

Não há corpo na resposta em caso de sucesso.

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **400 Bad Request**: Parâmetros obrigatórios ausentes.
- **404 Not Found**: Governança ou categoria não encontrada.
- **500 Internal Server Error**: Um erro interno ocorreu no servidor.

## Requisição GET para retornar todas as governanças do sistema ou de um determinado cliente

Endpoint: GET `/corporate/governance`

### Descrição

Essa requisição tem como objetivo retornar todas as governanças, filtrando de acordo com o tipo de usuário que está requisitando:

- se o usuário for um A2, serão listadas todas as governanças do sistema;
- se o usuário for um CUSTOMER, serão listadas todas as governanças do cliente que o usuário faz parte.

### Parâmetros de Requisição

- `cnpj`: recebe um número de cnpj para fazer a busca pela governança específica que pertence a ele.

### Exemplo de Requisição

```http
GET /corporate/governance
```

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "6895e4cd-534c-4468-bfe2-a602ceaac33a",
    "legal_name": "OWMKX NX OIWUQD UW",
    "status": "Ativa",
    "cnpj": "54447820000155",
    "updated_at": "2023-12-18T12:04:19.349Z",
    "created_at": "2023-12-18T12:04:19.349Z"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found:** Esse erro estoura quando o cliente não for encontrado.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para obter detalhes de uma Governança

Endpoint: GET `/corporate/governance/:id`

### Descrição

Esta requisição permite obter detalhes de uma governança específica com base no ID fornecido.

### Parâmetros de Requisição

- `id` (string): Identificador único da governança a ser recuperada.

### Exemplo de Requisição

```http
GET /corporate/governance/56768b14-9e5f-11ee-8c90-0242ac120002
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "56768b14-9e5f-11ee-8c90-0242ac120002",
  "legal_name": "Nome Legal da Governança",
  "cnpj": "12345678901234",
  "status": "Status do CNPJ",
  "share_capital": 100000.00,
  "street_address": "Rua Exemplo, 123 - Bairro",
  "city": "Cidade",
  "state": "Estado",
  "country": "País",
  "zip_code": "12345-678",
  "constitution_at": "2022-01-01T00:00:00.000Z",
  "registration_at": "2022-01-02T00:00:00.000Z",
  "state_registration": "Registro Estadual",
  "company_type": "Tipo de Empresa",
  "nire": "Número de Identificação do Registro de Empresa",
  "dissolution_at": "2023-01-01T00:00:00.000Z",
  "purpose": "Propósito da Governança",
  "updated_at": "2023-01-02T00:00:00.000Z",
  "management": [
    {
      "id": "admin123",
      "profile": "Perfil do Administrador",
      "name": "Nome do Administrador",
      "cnpj": "12345678901234",
      "operated_at": "2022-01-03T00:00:00.000Z",
      "leave_date": "2022-02-01T00:00:00.000Z",
      "term_start_date": "2022-01-04T00:00:00.000Z",
      "term_end_date": "2023-01-04T00:00:00.000Z"
    },
    // ... outros administradores ativos ...
  ],
  "cnae": "CNAE Principal",
  "branches": [
    {
      "id": "branch123",
      "cnpj": "12345678901234",
      "street_address": "Rua Filial, 456 - Bairro Filial",
      "city": "Cidade Filial",
      "state": "Estado Filial",
      "created_at": "2022-01-05T00:00:00.000Z"
    },
    // ... outras filiais ...
  ],
  "licenses": [
    {
      "id": "license123",
      "created_at": "2022-01-06T00:00:00.000Z",
      "expired_at": "2023-01-06T00:00:00.000Z",
      "title": "Licença Exemplo"
    },
    // ... outras licenças válidas ...
  ]
}

```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found**: Governança não encontrada com o ID fornecido.
- **500 Internal Server Error**: Um erro interno ocorreu no servidor.

## Requisição POST para Upload de Documentos

Endpoint: POST `/corporate/governance/documents/:id`

### Descrição

Esta requisição permite o upload de documentos associados a registros históricos específicos de uma governança. A rota identifica a categoria do histórico com base nos parâmetros fornecidos, como o tipo de ação a ser executado (e.g., upload de documento relacionado à mudança de razão social, endereço).

### Parâmetros de Requisição

- `idNav` (string): ID do registro histórico associado à governança.
- `file` (arquivo): Arquivo a ser enviado como parte do formulário de upload.
- `cnpj` (string): CNPJ associado à governança.

### Exemplo de Corpo da Requisição

```http
POST /corporate/governance/documents/4d65ef6e-9b9b-41d8-a77d-436cec14449a
Content-Type: multipart/form-data
```

### Exemplo de Corpo da Requisição

```multipart
{
  "cnpj": "12345678901234",
  "category": "social_reason",
  "file": (Um arquivo que deseje fazer o upload)
}
```

### Resposta de Sucesso (200 OK)

```json
{
  "id": "document_url"
}
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **400 Bad Request**: Parâmetros obrigatórios ausentes.
- **404 Not Found**: Histórico ou categoria não encontrada.
- **500 Internal Server Error**: Um erro interno ocorreu no servidor.

## Requisição GET para Listagem de CNPJs

Endpoint: GET `/corporate/governance/list/cnpjs`

### Descrição

Esta requisição permite obter uma lista de CNPJs associados às governanças do usuário. A rota diferencia o tipo de usuário (cliente ou A2) para fornecer informações específicas.

### Exemplo de Requisição

```http
GET /corporate/governance/list/cnpjs
```

### Resposta de Sucesso  (200 OK)

```json
[
  {
    "id": "governance_id_1",
    "cnpj": "12345678901234"
  },
  {
    "id": "governance_id_2",
    "cnpj": "56789012345678"
  },
  {
    "id": "governance_id_3",
    "cnpj": "90123456781234"
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found:** Empresa do usuário não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição DELETE para Deleção de Governança

Endpoint: DELETE `/corporate/governance/:id`

### Descrição

Esta requisição permite excluir uma governança com base no seu ID. A operação de deleção é irreversível e remove permanentemente todos os dados associados à governança especificada.

### Exemplo da Requisição

```http
GET /corporate/governance/4d65ef6e-9b9b-41d8-a77d-436cec14449a
```

### Resposta de Sucesso (204 No Content)

Não há corpo na resposta. A governança foi excluída com sucesso.

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found:** Governança com o ID especificado não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para Listar Históricos da Governança

Endpoint: DELETE `/corporate/governance/history/:category/:id`

### Descrição

Esta requisição permite obter o histórico das categorias associadas a uma governança específica. Os registros de histórico são listados com base no ID da governança, oferecendo opções para pesquisa, ordenação por data de criação e ordenação por data de operação.

### Parâmetros de Requisição

- `search` (parâmetro de consulta): Termo de pesquisa opcional para filtrar os registros de endereços.
- `governanceId` (parâmetro de caminho): O ID da governança para a qual o histórico de endereços será listado.
- `created_at` (parâmetro de consulta): Tipo de ordenação para a data de criação (ASC ou DESC). Padrão: ASC.
- `operated_at` (parâmetro de consulta): Tipo de ordenação para a data de operação (ASC ou DESC). Padrão: ASC.

### Exemplo da Requisição

```http
GET /corporate/governance/:category/:governanceId?search=termo&created_at=ASC&operated_at=DESC
```

### Resposta de Sucesso (200 OK)

```json
[
  {
    "id": "1",
    "address": "Rua XYZ, 123",
    "complement": "Apto 101",
    "zip_code": "12345-678",
    // ... outros dados específicos da categoria ...
  }
]
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found:** Governança com o ID especificado não encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.

## Requisição GET para Obter Extrato da Governança

Endpoint: GET `/corporate/governance/extract/:id`

### Descrição

Esta requisição permite obter um extrato detalhado da governança com todos os históricos relacionados a ela. O extrato inclui informações sobre status, razões sociais, endereços, NIREs, capital social, CNAEs, objetos sociais, gestão e titularidade, filiais e licenças.

### Parâmetro de Requisição

- `id`: O ID da governança para a qual o extrato será obtido.

### Exemplo de Requisição

```http
GET /corporate/governance/extract/6895e4cd-534c-4468-bfe2-a602ceaac33a
```

### Exemplo de Resposta de Sucesso (200 OK)

```json
{
  "id": "1",
  "cnpj": "12345678901234",
  "status": "Ativo",
  "legal_name": "Empresa ABC LTDA",
  "state_registration": "123456789",
  "registration_at": "2022-01-01T12:00:00Z",
  "constitution_at": "2022-01-01T10:00:00Z",
  "cnpj_statuses": [
    {
      "id": "1",
      "status": "Ativo",
      "operated_at": "2023-01-01T12:00:00Z"
    },
    {
      "id": "2",
      "status": "Inativo",
      "operated_at": "2023-02-01T14:30:00Z"
    }
  ],
  "nires": [
    {
      "id": "1",
      "nire": "123456789",
      "operated_at": "2023-01-01T12:00:00Z"
    }
  ],
  "addresses": [
    {
      "id": "1",
      "operated_at": "2023-01-01T12:00:00Z",
      "address": "Rua ABC, 123, Cidade A, Estado A - País A"
    }
  ],
  "share_capitals": [
    {
      "id": "1",
      "operated_at": "2023-01-01T12:00:00Z",
      "amount": 100000,
      "stock": 10000,
      "holded_stock": 90000,
      "share_capital_type": "POSITIVE"
    }
  ],
  "cnaes": [
    {
      "id": "1",
      "code": "1234-5",
      "cnae": "Atividade A",
      "operated_at": "2023-01-01T12:00:00Z"
    }
  ],
  "purposes": [
    {
      "id": "1",
      "operated_at": "2023-01-01T12:00:00Z",
      "purpose": "Objetivo A"
    }
  ],
  "management": [
    {
      "id": "1",
      "profile": "Administrador",
      "name": "Admin A",
      "cnpj": null,
      "operated_at": "2023-01-01T12:00:00Z",
      "leave_date": null,
      "term_start_date": "2023-01-01T12:00:00Z",
      "term_end_date": null
    }
  ],
  "branches": [
    {
      "id": "1",
      "cnpj": "98765432109876",
      "street_address": "Rua XYZ, 456, Cidade B, Estado B - País B",
      "created_at": "2023-01-01T12:00:00Z"
    }
  ],
  "licenses": [
    {
      "id": "1",
      "created_at": "2023-01-01T12:00:00Z",
      "expired_at": "2023-12-31T23:59:59Z",
      "title": "Licença A"
    }
  ]
}
```

### Possíveis Erros

- **401 Unauthorized:** Acesso negado ou jwt expirado.
- **404 Not Found:** Esse erro estoura quando a governança não for encontrada.
- **500 Internal Server Error:** Um erro interno ocorreu no servidor.
