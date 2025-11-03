# Sistema IManage

O sistema `IManage` é uma plataforma de gerenciamento de documentos que oferece soluções abrangentes para armazenar, organizar e controlar documentos digitais. Os métodos documentados simplificam a integração com o sistema IManage, tornando a gestão de documentos mais eficiente.

---

## Método `uploadDocument`

Este método faz o upload de um documento para o sistema `IManage`.

**Parâmetros:**

- `document` (Express.Multer.File): O arquivo de documento a ser carregado.
- `projectName` (string): O nome do projeto ao qual o documento será associado.

**Retorno:**

- Nenhum retorno. Lança uma exceção se ocorrer um erro no processo de upload.

---

## Método `downloadDocument`

Este método faz o download de um documento do sistema `IManage`.

**Parâmetros:**

- `documentId` (string): O ID do documento a ser baixado.
- `projectName` (string): O nome do projeto ao qual o documento pertence.

**Retorno:**

- Retorna um objeto `IIManageDownloadResponse` que contém as seguintes propriedades:
  - `filename` (string): O nome do arquivo.
  - `extension` (string): A extensão do arquivo.
  - `buffer` (string): O conteúdo do arquivo em formato de buffer.

---

## Método `listDocuments`

Este método lista os documentos em uma pasta específica no sistema `IManage`.

**Parâmetros:**

- `projectName` (string): O nome do projeto cujos documentos serão listados.

**Retorno:**

- Retorna uma matriz de objetos `IManageListDocumentsResponse` contendo informações sobre os documentos listados.

---

## Método `deleteDocument`

Este método exclui um documento do sistema `IManage`.

**Parâmetros:**

- `documentId` (string): O ID do documento a ser excluído.

**Retorno:**

- Nenhum retorno. Lança uma exceção se ocorrer um erro durante a exclusão.

---

## Método `getOrCreateWorkspace`

Este método obtém ou cria um caso no sistema `IManage` para um projeto específico.

**Parâmetros:**

- `projectName` (string): O nome do projeto.
- `library` (string): O nome da biblioteca.

**Retorno:**

- Retorna um objeto com a chave `id`, que representa o ID do caso obtido ou criado.

---

## Método `createFolder`

Este método cria uma pasta dentro de um caso no sistema `IManage`.

**Parâmetros:**

- `library` (string): O nome da biblioteca.
- `workspaceId` (string): O ID do caso no qual a pasta será criada.

**Retorno:**

- Nenhum retorno. Lança uma exceção se ocorrer um erro durante a criação da pasta.

---

## Método `getCustomer`

Este método obtém informações sobre o usuário autenticado no sistema `IManage`.

**Retorno:**

- Retorna um objeto `CustomerData` contendo informações do usuário, incluindo as chaves `user` e `library`.
- Lança uma exceção se o usuário não estiver autenticado.

---

## Método `getFolder`

Este método obtém informações sobre a pasta em um caso específico no sistema `IManage`.

**Parâmetros:**

- `library` (string): O nome da biblioteca.
- `workspaceId` (string): O ID do caso no qual a pasta está localizada.

**Retorno:**

- Retorna um objeto `IManageFolderResponse`, contendo os seguintes campos:
  - `id` (string): o id da pasta.
  - `name` (string): O nome da pasta.
- Ou retorna `null` se a pasta não for encontrada.

---

## Método `getToken`

Este método obtém um token de acesso para autenticação no sistema `IManage`.

**Retorno:**

- Nenhum retorno. Armazena o token obtido na variável `this.headers`.

---

## Método `postApi`

Este método realiza uma requisição POST para o sistema `IManage`.

**Parâmetros:**

- `endpoint` (string): O endpoint da API.
- `body` (qualquer tipo): O corpo da requisição.

**Retorno:**

- Retorna a resposta da requisição.
- Lança uma exceção se ocorrer um erro durante a requisição.

---

## Método `getApi`

Este método realiza uma requisição GET para o sistema `IManage`.

**Parâmetros:**

- `endpoint` (string): O endpoint da API.

**Retorno:**

- Retorna a resposta da requisição.
- Lança uma exceção se ocorrer um erro durante a requisição.

---

## Método `postFormApi`

Este método realiza uma requisição POST de formulário para o sistema `IManage`.

**Parâmetros:**

- `endpoint` (string): O endpoint da API.
- `body` (FormData): O corpo da requisição em formato de formulário.

**Retorno:**

- Retorna a resposta da requisição.
- Lança uma exceção se ocorrer um erro durante a requisição.
