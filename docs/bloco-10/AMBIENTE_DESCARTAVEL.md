# Bloco 10 — Ambiente descartável

29/11/2026. Checkout exclusivo `%LOCALAPPDATA%/Ajudae/Bloco-10-2026-11-29/ajudae-v1`, branch `integracao/ajudae-v1`, com worktree e stage limpos em `46d4a187de3dc7cf78c9161571006e30f0607dc8` na entrada. A `dev` principal continuou em `74609bf`, com os arquivos locais preexistentes.

As instâncias executaram `C:/laragon/bin/mysql/mysql-8.4.3-winx64/bin/mysqld.exe` em 8.4.3, todas em TCP `127.0.0.1` e com datadirs próprios sob `%LOCALAPPDATA%/Ajudae/Bloco-10-2026-11-29/qa-fases-4-6`. Os processos usaram `--no-defaults`, o bind de loopback e o modo sem monitor para conferir o PID real com o arquivo de PID do servidor.

| Uso | Porta e PID durante a rodada | UUID | Datadir relativo ao QA | Schema e usuário efetivo |
| --- | --- | --- | --- | --- |
| Suíte automatizada | 33440 · 8368 | `d596ff61-ec52-11f1-bf4d-5ccd5b4273cb` | `suite/data` | `ajudae_tcc_testing` · `qa_b10_suite@127.0.0.1` |
| Web e concorrência | 33441 · 1424 | `126ae533-ec53-11f1-af1d-5ccd5b4273cb` | `web/data` | `ajudae_b10_web` · `qa_b10_web@127.0.0.1` |
| Atualização incremental | 33441 · 1424 | `126ae533-ec53-11f1-af1d-5ccd5b4273cb` | `web/data` | `ajudae_b10_incremental` · `qa_b10_incremental@127.0.0.1` |
| Legado dedicado | 3307 · 13156 | `171821bd-ec53-11f1-830f-5ccd5b4273cb` | `legacy/data` | `ajudae_tcc_testing` e `ajudae_tcc_upgrade_testing` · `qa_b10_legacy@127.0.0.1` |

Todos os perfis passaram no cruzamento entre cliente MySQL e PDO do Laravel. O preflight verificou versão, host, porta, UUID, datadir, PID, schema, usuário efetivo e ID da conexão. As primeiras conexões cliente/PDO foram respectivamente 8/9 na suíte, 9/10 na Web, 11/12 no incremental, 9/10 no perfil legado e 11/12 no upgrade. O procedimento repetiu a verificação antes de migrations, testes com escrita e ensaios HTTP. A porta 3306 e o schema `ajudae_tcc` ficaram fora da rodada.

O Windows cria um processo monitor por padrão. Na primeira partida, o PID do filho no `pid-file` diferiu do PID do launcher. O isolamento bloqueou as operações de banco. A retomada usou o mesmo datadir, validou o UUID anterior e associou PID e listener com `--no-monitor`. Nenhum datadir foi reinicializado nessa retomada.

## Configuração de teste

- PHP 8.4.28 com PDO MySQL e PDO SQLite habilitado na linha de comando. Os testes que explicitamente optam por SQLite em memória mantiveram essa configuração. `DB_URL` e socket foram neutralizados. A configuração efetiva confirmou ausência de DSN alternativo em MySQL e SQLite.
- `phpunit.xml` fornece defaults de MySQL e schema de teste. As variáveis efetivas ficaram fixadas no processo de QA. O legado usa a porta 3307, o schema-base que o teste exige e outro schema exclusivo para a migração. A trava do teste permaneceu intacta.
- Web em `APP_ENV=local`, debug, autenticação Web ligada e modo demonstrativo desligado. Os servidores PHP escutaram exclusivamente nas portas locais 8810 e 8811, com processos e sessões independentes. O manifesto Vite veio do checkout integrado.
- Chaves de aplicação e senhas sintéticas exclusivas ficaram em diretório com ACL restrita. Cada usuário MySQL recebeu privilégios limitados aos próprios schemas. A credencial administrativa da instância descartável foi usada na inicialização e no encerramento.
- Sessões Web em arquivo, cache Web em arquivo e sessões/cache da suíte em memória. Filas síncronas, e-mail em array, armazenamento privado e imagens no datadir de aplicação isolado, nenhum bucket externo. Ausência de `.env`, `.env.testing`, cache de configuração e `public/hot` no checkout integrado.

## Situação final

Os dois servidores HTTP e as três instâncias MySQL estão desligados. O `mysqladmin shutdown` em TCP foi recusado para a credencial administrativa local. O encerramento dos processos foi confirmado pelo Windows e por conexões de prova nas portas 3307, 33440, 33441, 8810 e 8811. Os logs do MySQL não registraram confirmação de shutdown limpo. Os três datadirs foram preservados.

As configurações e evidências brutas permanecem no diretório restrito de QA. O ZIP de revisão contém somente o delta sanitizado e os relatórios. O checkout integrado conserva o build Vite e a branch local para a próxima fase.
