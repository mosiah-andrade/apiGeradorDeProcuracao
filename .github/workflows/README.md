# CI/CD do monorepo Asaweb

- API-PHP: CI automático; publicação na Hostinger continua manual. O workflow de release é apenas uma validação e não faz deploy.
- Sistema comercial: CI valida instalação, lint (relatório não bloqueante temporariamente), TypeScript e build. Vercel continua responsável pelo deploy existente.
- Front público: CI exige instalação reproduzível, lint, TypeScript e export estático.
- Não armazenar config.php, chaves, tokens ou arquivos temporários do Word no Git.
- Não configurar deploy automático da API PHP sem backup, aprovação e destino isolado.
- Os workflows não fazem deploy para Hostinger nem Vercel.
