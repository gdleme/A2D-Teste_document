# C4 - Context

```mermaid
---
title: "A2 Digital: System Context"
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
    A2D["A2 Digital
    [Software System]
    Serve um aplicação web que permite
    consultar clientes, projetos, escopos e tarefas.
    Permite também criação de novos projetos,
    envio de documentos, envio de mensagens
    e notificações por email, cadastro de usuários
    e permissões e gestão da governança das empresas."]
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
    Envia documentos. Cria projetos. Envia mensagens." -->A2D
    UserCA-- "Visualiza projetos, escopos e tarefas.
    Envia documentos. Envia mensagens.
    Cria projetos. Cadastra colaboradores e
    define permissões." -->A2D
    UserC-- "Visualiza projetos, escopos e tarefas.
    Envia documentos. Gerencia governança das empresas." -->A2D
    UserA-- "Visualiza projetos, escopos e tarefas.
    Envia documentos. Gerencia governança das empresas.
    Cadastra colaboradores A2 e define permissões" -->A2D
    A2D-- "Gerencia documentos. Cria pastas." -->SS_IMANAGE
    A2D-- "Envia emails." -->SS_MAILCHIMP
    A2D-- "Busca projetos, escopos, tarefas
    e clientes. Cria projetos." -->SS_NETOFFICE
    A2D-- "Busca dados de empresas." -->SS_SERPRO
    classDef focusSystem fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef supportingSystem fill:#666,stroke:#0b4884,color:#ffffff
    classDef person fill:#08427b,stroke:#052e56,color:#ffffff
    class UserCC,UserCA,UserC,UserA person
    class A2D focusSystem
    class SS_IMANAGE,SS_MAILCHIMP,SS_NETOFFICE,SS_SERPRO supportingSystem

```
