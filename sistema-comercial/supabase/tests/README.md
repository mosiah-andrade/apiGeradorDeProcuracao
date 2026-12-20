# Testes automatizados do Supabase

Este diretório contém testes SQL executados pelo Supabase CLI com pgTAP.

## O que o CI valida

O workflow `.github/workflows/ci-supabase.yml` executa em Pull Requests para `main`, em pushes na `main` quando há alterações no Supabase e também pode ser iniciado manualmente.

O pipeline:

1. Inicia uma instância descartável do Supabase com Docker.
2. Reconstrói o banco local aplicando todas as migrations versionadas.
3. Executa os testes SQL deste diretório com `supabase test db`.

A CLI fica fixada na versão `2.107.0` para evitar mudanças inesperadas de comportamento entre versões principais.

## Testar localmente (PowerShell)

Na raiz do repositório:

```powershell
Set-Location .\sistema-comercial

npx supabase start
npx supabase db reset
npx supabase test db
```

O Docker Desktop precisa estar em execução. O comando `db reset` recria somente o banco local e reaplica as migrations e os dados de seed configurados.

Para encerrar o ambiente local:

```powershell
npx supabase stop
```

## Cobertura atual do CRM

O arquivo `crm_rls_test.sql` verifica:

- RLS habilitado em `crm_atividades`.
- Ausência de privilégio de leitura para `anon`.
- Isolamento de leitura entre dois usuários autenticados.
- Criação de atividade para cliente próprio.
- Bloqueio de criação de atividade em cliente de terceiros.
- Atualização de atividade própria.
- Bloqueio de transferência de atividade para cliente de terceiros.
- Bloqueio de atualização e exclusão de atividade de terceiros.
- Leitura da atividade pelo respectivo proprietário.
- Exclusão em cascata das atividades ao excluir o cliente, preservando os dados do outro usuário.

Os usuários, clientes e atividades usados nos testes são fictícios. O arquivo executa os cenários em uma transação e termina com `ROLLBACK`; nenhum dado de teste é persistido.

## Limites de segurança

- O workflow não recebe `SUPABASE_ACCESS_TOKEN`, senha do banco remoto nem `service_role`.
- Não executa `supabase link`, `supabase db push` ou qualquer operação no projeto hospedado.
- Um teste aprovado demonstra o comportamento do schema local construído pelas migrations versionadas; não substitui testes funcionais da aplicação nem uma auditoria do banco remoto.
- Ao adicionar novas tabelas ou políticas, inclua testes de autorização para usuários próprios, usuários alheios e papel `anon`, conforme o modelo de acesso da tabela.
