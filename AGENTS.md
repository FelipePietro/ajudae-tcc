# AGENTS.md — Ajudaê

## Escopo e fontes

- Leia estas instruções e as referências da área antes de editar. Confira branch, HEAD, stage, alterações locais e arquivos não rastreados. Preserve alterações de terceiros.
- Ordem de autoridade. Instrução explícita atual do proprietário, regras oficiais e decisões posteriores aprovadas, contratos e comportamento coberto por testes, orientações deste arquivo, exemplos e fixtures. Registre divergências para revisão.
- A V1 está funcional e estruturalmente congelada. Corrija defeitos reproduzidos dentro do escopo autorizado. Mudanças de regras, arquitetura, UI, migrations, contratos ou funcionalidades exigem autorização específica. Preserve layouts, componentes e os dois modos Web.
- Consulte as [regras V1](Ajudae_Regras_de_Negocio_V1.md), as [decisões vigentes](docs/decisoes.md), os [contratos](docs/api.md) e o [planejamento](docs/planejamento.md).

## Arquitetura

Laravel 13, PHP 8.4+, MySQL 8.4, Blade, Vite e JavaScript. O Web integrado usa sessão tipada, autorização no servidor e CSRF. A API privada usa Sanctum Bearer em `/api/v1`. Pessoa e ONG são identidades distintas. O demonstrativo usa fixtures sintéticas e fica isolado da jornada integrada. As migrations e os lockfiles são as referências versionadas de banco e dependências.

Os documentos privados passam pelo Laravel com autorização e auditabilidade. Discos locais atendem ao desenvolvimento. A configuração de S3 privado do Railway consta no [guia de operação](docs/deploy.md). Certificados PDF são gerados sob demanda.

## Execução segura

- Use contas e arquivos sintéticos. Antes de migrations, escrita ou testes de banco, confirme servidor, porta, UUID, datadir, schema e usuário por cliente e PDO. Confira também `DB_URL`, cache e configuração efetiva do PHPUnit. Preserve o MySQL principal e mantenha QA em loopback, com instâncias e schemas próprios.
- Nunca exponha credenciais, cookies, sessões, dumps, documentos privados ou backups restritos. Use arquivos de ambiente locais e chaves descartáveis. A confirmação de contenção externa é condição de publicação.
- Restrinja mudanças ao checkout autorizado. Operações destrutivas, publicação, merge, reescrita de histórico, alteração de autoria, deploy e alterações de secrets exigem autorização explícita. Preserve a ancestralidade original.
- Preserve testes, fixtures, assets, lockfiles e arquivos de infraestrutura necessários. Valide referências diretas, convenções do Laravel e descoberta automática antes de retirar arquivos.
- Ao concluir, registre resultados reais, limitações e SHA. Quando solicitado, entregue delta sanitizado com manifesto e SHA-256 em `Desktop/Zips`. Relatórios de execução e evidências brutas ficam fora da árvore final.

## Comandos úteis

`composer install`, `npm ci`, `npm run build`, `php artisan route:list`, `php artisan view:cache`, `composer check-platform-reqs`, `git diff --check` e `git fsck --strict`. Para configuração e validação com MySQL, siga [Instalação](docs/instalacao.md) e [Testes](docs/testes.md).
