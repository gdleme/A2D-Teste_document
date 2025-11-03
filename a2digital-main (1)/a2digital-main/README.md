# A2 Digital

A2 Digital é uma aplicação web a qual permite o usuário externo (cliente) acompanhar o andamento de seu pedido junto a dententora da plataforma (usuário interno), bem como fazer upload e download de documentos, solicitar novos serviços, incluir e gerir permissões novos usuários ligados à sua organização. Cada pedido é composto por pelo menos um escopo, e este por pelo menos uma tarefa com um responsável. A plataforma permite o envio de mensagens e notificações por email. Apresenta também o serviço de governança societária com a criação da governança, com edição e deleção de suas informações.

## Pré-requisitos

- [pnpm](https://pnpm.io/)
- [turbo repo](https://turbo.build/repo/docs)
- [trunk](https://trunk.io/)

## Trunk

```bash
trunk git-hooks sync
```

## Instalação

```bash
pnpm config set store-dir ~/.local/share/pnpm/store
pnpm install
```

## Variáveis de ambiente

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
cp apps/queue/.env.example apps/queue/.env
cp packages/database/.env.example packages/database/.env

```

## Sem devcontainer

```bash
docker-compose up
```

## Execução

```bash
turbo dev
```

app: http://localhost:3000

api: http://localhost:3001

queue: http://localhost:3002

## Opcional

Para executar apenas a API, execute o comando abaixo:

```bash
turbo dev --filter api
```
