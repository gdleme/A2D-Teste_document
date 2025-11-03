# IManageService

O serviço `IManageService` é responsável por fornecer funcionalidades relacionadas à integração com o sistema `IManage`.

## Métodos

### uploadDocument

Este método permite fazer o upload de um documento para o sistema `IManage` em relação a um projeto identificado pelo seu ID externo.

**Parâmetros:**

- `data` (objeto): Um objeto que contém os seguintes campos:
  - `document` (Express.Multer.File): O arquivo do documento a ser enviado.
  - `projectExternalId` (string): O ID externo do projeto ao qual o documento será associado.

**Comportamento:**

- O método realiza as seguintes etapas:
  1. Recupera o projeto associado ao ID externo fornecido.
  2. Verifica se o projeto existe. Caso contrário, lança uma exceção de "Projeto não encontrado".
  3. Chama o `apiProvider` para fazer o upload do documento no sistema `IManage`, associando-o ao título do projeto.

### listDocuments

Este método permite listar os documentos associados a um projeto específico no sistema `IManage`.

**Parâmetros:**

- `projectExternalId` (string): O ID externo do projeto para o qual os documentos serão listados.

**Comportamento:**

- O método realiza as seguintes etapas:
  1. Recupera o projeto associado ao ID externo fornecido.
  2. Verifica se o projeto existe. Caso contrário, lança uma exceção de "Projeto não encontrado".
  3. Chama o `apiProvider` para listar os documentos associados ao projeto no sistema `IManage`.

### deleteDocument

Este método permite excluir um documento do sistema `IManage`.

**Parâmetros:**

- `documentId` (string): O ID do documento a ser excluído.

**Comportamento:**

- O método chama o `apiProvider` para excluir o documento do sistema `IManage` com base no ID fornecido.
