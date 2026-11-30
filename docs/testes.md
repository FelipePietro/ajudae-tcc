# Testes e verificações

- Use `vendor/bin/phpunit` com PHP 8.4+ e `pdo_sqlite` para casos específicos. Execute os testes de `tests/Feature` que começam com `Visual`, além de `ContextualBrandNavigationTest` e `OngPublicNavigationTest`, em modo demonstrativo. Execute os demais Feature e `tests/Unit` em modo integrado, com exceção do teste legado de certificados.
- `LegacyCertificateMigrationTest` requer `RUN_CERT_UPGRADE_TEST=1` e o par de schemas descartáveis que o próprio teste verifica em instância dedicada na porta 3307. Confira a identidade da instância antes de rodar.
- Execute `node --test --test-isolation=none --test-concurrency=1 tests/Frontend/*.mjs` com os testes em modo demonstrativo, incluindo o renderizador Blade. Ajuste a expansão do glob conforme o shell.
- Use `npm run build`, `php artisan view:cache`, `composer check-platform-reqs`, `vendor/bin/pint --test` no escopo da alteração e `php artisan route:list` em cada modo.
- Em navegador, use um perfil isolado, atores sintéticos e storage de QA. Registre HTTP e persistência para as jornadas críticas. Diferencie verificação de DOM, captura visual e resultado do servidor.
- Para segurança de QA, confirme executável, UUID, porta, usuário e schema por MySQL e PDO antes de escrever. Use credenciais limitadas ao schema, datadirs próprios e porta distinta de 3306.
