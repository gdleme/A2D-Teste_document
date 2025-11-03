# C4 - Container

```mermaid
---
title: "A2 Digital: C4 - Container"
---
flowchart TD
    UserCC["Cliente Colaborador
    [Person]
    Um usuário que é um colaborador em
    uma empresa que é cliente da A2."]
    UserCA["Cliente Administrador
    [Person]
    Um usuário que é um administrador em
    uma empresa que é cliente da A2."]
    UserC["Colaborador A2
    [Person]
    Um usuário que é um colaborador da A2."]
    UserA["Administrador A2
    [Person]
    Um usuário que é um administrador da A2."]
    WEB["Aplicação Web
    [Next]
    Perrmite consultar clientes, projetos,
    escopos, tarefas e históricos de alteração.
    Permite também criação de novos projetos,
    envio de documentos, envio de mensagens
    por email e cadastro de usuários e permissões."]
    API["API
    [Nest]
    Provê API para ações da aplicação e é
    responsável por integrações externas."]
    QUEUE["Fila
    [Bull]
    Realiza ações assíncronas e é
    responsável por integrações externas."]
    REDIS[("Redis
    [Memetria]
    Armazena ações assíncronas.")]
    PGSQL[("Postgres
    [NEON]
    Armazena dados relacionais.")]
    SS_IMANAGE["iManage
    [Software System]
    Provê API para gestão de documentos."]
    SS_MAILCHIMP["MailChimp
    [Software System]
    Provê API para envio de emails transacionais."]
    SS_NETOFFICE["NetOffice
    [Software System]
    Provê API para consulta e criação de projetos,
    consulta de escopos, tarefas e clientes."]
    SS_SERPRO["SERPRO
    [Software System]
    Provê API para consulta de dados cadastrais
    de empresas da base da receita federal."]
    UserCC-- "Visualiza projetos, escopos e tarefas.
    Envia documentos. Envia mensagens." -->WEB
    UserCA-- "Visualiza projetos, escopos e tarefas.
    Envia documentos. Envia mensagens.
    Cria projetos. Cadastra colaboradores e
    define permissões." -->WEB
    UserC-- "Visualiza projetos, escopos e tarefas.
    Envia documentos." -->WEB
    UserA-- "Visualiza projetos, escopos e tarefas.
    Envia documentos. Cadastra colaboradores A2 e
    define permissões" -->WEB
    subgraph A2D[A2 Digital]
        WEB-- "Realiza chamadas para\n[REST, HTTPS]" -->API
        API-- "Lê e esvreve no\n[SQL]" --->PGSQL
        API-- "Lê e esvreve no\n[Redis Serialization Protocol]" -->REDIS
        QUEUE-- "Lê e esvreve no\n[Redis Serialization Protocol]" -->REDIS
        QUEUE-- "Lê e esvreve no\n[SQL]" --->PGSQL


    end
    API-- "Gerencia documentos. Cria pastas.\n[REST, HTTPS]" ---->SS_IMANAGE
    API-- "Busca dados de empresas." ---->SS_SERPRO
    QUEUE-- "Envia emails.\n[REST, HTTPS]" ---->SS_MAILCHIMP
    QUEUE-- "Busca projetos, escopos, tarefas
    e clientes. Cria projetos.\n[REST, HTTPS]" ---->SS_NETOFFICE


    classDef supportingSystem fill:#666,stroke:#0b4884,color:#ffffff
    classDef person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef container fill:#1168bd,stroke:#0b4884,color:#ffffff
    class UserCC,UserCA,UserC,UserA person
    class API,WEB,QUEUE,REDIS,PGSQL container
    class SS_IMANAGE,SS_MAILCHIMP,SS_NETOFFICE,SS_SERPRO supportingSystem
    style A2D fill:none,stroke:#CCC,stroke-width:2px
    style A2D color:#fff,stroke-dasharray: 5 5
```
