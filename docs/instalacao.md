# Instalação local

Use PHP 8.4+ com PDO MySQL, GD e os demais requisitos do [Composer](../composer.json), MySQL 8.4 e uma versão do Node compatível com os motores do lockfile npm. Use um checkout limpo da referência de trabalho.

1. Execute `composer install` e `npm ci` com os lockfiles versionados.
2. Copie `.env.example` para `.env`. Configure URL local, banco e armazenamento exclusivos. Use uma chave nova com `php artisan key:generate`.
3. Para o modo integrado local, configure `AJUDAE_WEB_AUTH=true` e `AJUDAE_DEMO=false`. Para a demonstração, use `AJUDAE_WEB_AUTH=false` e `AJUDAE_DEMO=true`. Use sessão em arquivo no Web local, armazenamento sintético e e-mail em memória.
4. Com a identidade da instância e a conexão PDO verificadas, execute `php artisan migrate` no schema local selecionado.
5. Execute `npm run build` e inicie com `php artisan serve`. Confira `/up` e `php artisan route:list`.

Antes de testes que gravam dados, confira `DB_URL`, variáveis externas e o ambiente do PHPUnit. Consulte [Testes](testes.md).
