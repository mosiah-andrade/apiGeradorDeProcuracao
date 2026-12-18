# CI/CD do monorepo Asaweb

## Estratégia atual

- GitHub Actions executa verificações em Pull Requests e em pushes para `main`, filtrando por diretório.
- Vercel continua responsável pelo deploy do `sistema-comercial/`. Não configure outro deploy concorrente no GitHub Actions.
- A API PHP não possui deploy automático. O workflow manual `api-php-release-check.yml` apenas valida o pacote; ele não publica arquivos na Hostinger.
- Front público possui CI de lint e TypeScript. A publicação continua no processo já configurado na Hostinger.
- Blog Solar ainda não tem CI próprio porque o diretório não contém `package-lock.json`; gerar e versionar um lockfile será pré-requisito para um `npm ci` reprodutível.

## Workflows

| Workflow | Escopo | Ação |
|---|---|---|
| `ci-api-php.yml` | `API-PHP/**` | Verifica PHP e arquivos sensíveis |
| `ci-sistema-comercial.yml` | `sistema-comercial/**` | `npm ci`, ESLint e TypeScript |
| `ci-front-publico.yml` | `front-contratos-next/**` | `npm ci`, lint e TypeScript |
| `api-php-release-check.yml` | Execução manual | Validação pré-publicação; sem deploy |

## Regras de segurança

1. Não versionar `API-PHP/config.php`, chaves, tokens, arquivos `.env` ou credenciais.
2. Manter `config.php` na Hostinger e fornecer somente um exemplo sem segredos no Git.
3. Fazer backup da pasta de destino antes de qualquer publicação na Hostinger.
4. Não usar sincronização que apague arquivos remotos não presentes no repositório (por exemplo, opções equivalentes a `--delete`).
5. Publicar a API PHP somente após revisão manual e teste de compatibilidade com todos os consumidores.
6. Não criar um segundo pipeline de deploy para a Vercel enquanto a integração Git existente estiver ativa.

## Antes de habilitar proteção da branch

Após o primeiro Pull Request, confirmar que os workflows aparecem e identificar os nomes exatos dos checks. Depois, configurar proteção de `main` para exigir os checks desejados. Não exigir um check que não tenha executado no PR.

## Limitações conhecidas

- Atualmente o repositório contém apenas `API-PHP/.gitignore`; os arquivos PHP não estão versionados na branch principal. O CI da API avisa que não há código para validar. O release check manual falhará até a API sanitizada ser restaurada.
- O blog não tem lockfile npm no repositório; CI reprodutível pendente.
- A validação de CI não substitui testes funcionais, testes de integração, nem homologação em produção.
