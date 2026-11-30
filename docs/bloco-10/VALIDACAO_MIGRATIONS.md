# Bloco 10 — Validação de migrations

29/11/2026. MySQL 8.4.3, Laravel do checkout integrado e conexão verificada antes de toda escrita. [Ambiente e isolamento](AMBIENTE_DESCARTAVEL.md)

| Ensaio | Comando ou inspeção | Resultado |
| --- | --- | --- |
| Instalação limpa · suíte | `php artisan migrate --force --no-ansi` em `ajudae_tcc_testing` na 33440, a partir de schema vazio | 31 migrations, 48 tabelas incluindo o registro de migrations, 62 FKs. 22,2 s. |
| Instalação limpa · Web | Mesmo comando, schema vazio `ajudae_b10_web`, porta 33441 | 31 migrations, 48 tabelas, 62 FKs. 12 s. |
| Atualização incremental | Aplicação via `--path` das 30 migrations da base `74609bf`. Inserção de categoria sintética via SQL. `migrate` aplicou somente a migration de idempotência. | ID e atributos da categoria preservados. Schema convergiu para 31 migrations, 48 tabelas, 62 FKs. |
| Rollback focal | `migrate:rollback --force --step=1 --path=database/migrations/2026_11_26_000001_create_evento_criacao_idempotencia.php` | Tabela de idempotência e replay removidos. Categoria persistida no ensaio permaneceu. O histórico geral de migrations não foi revertido. |
| Reaplicação focal | `migrate --force --path=database/migrations/2026_11_26_000001_create_evento_criacao_idempotencia.php` | Tabela recriada com zero registros e restrições originais. |

A primeira tentativa de inserir a categoria sintética presumiu timestamps que `cat_evento` não tem. Corrigi a fixture do ensaio e continuei no schema já migrado. Nenhuma migration funcional precisou de alteração.

## Idempotência de Eventos · EV-04

A inspeção de `information_schema` confirmou PK composta, única, nas colunas `ator_tipo, ator_id, chave_hash`. O ator usa enum `ong/pessoa`, ID `BIGINT UNSIGNED`, hashes de 64 caracteres e `evento_id BIGINT UNSIGNED NULL` compatível com a PK de Evento. O índice secundário atende à FK. Após tentativa de duplicação, o MySQL retornou 1062. Ao excluir o Evento sintético, a FK aplicou `ON DELETE SET NULL` e preservou o replay. O rollback focal apagou esse registro junto com a tabela. A reaplicação não recupera o histórico anterior de reenvios.

Os testes com MySQL confirmaram reserva e recuperação de intenção, repetição com mesmo payload, 409 em payload divergente e em replay de Evento excluído, rollback de criação conjunta e compensação da imagem quando a segunda Agenda falha. O ensaio HTTP de corrida está registrado nos [resultados](RESULTADOS_TESTES.md).

## Upgrade legado de certificados

`LegacyCertificateMigrationTest` rodou com `RUN_CERT_UPGRADE_TEST=1`, MySQL dedicado em 3307 e as proteções originais. **1 teste e 8 asserções, sem skip.** A estrutura legada com uma emissão sintética foi preservada e a migration interrompeu antes de alterar o schema. O segundo percurso usou a tabela legada vazia, evoluiu o schema e persistiu certificado com as novas FKs, código de verificação e carga de 60 minutos. A reexecução manteve uma única emissão.

A inspeção do schema dedicado confirmou PK, unicidades do código legado, código de verificação e par Evento/Pessoa, FKs `RESTRICT` para Pessoa, Evento e inscrição legada. A evolução de um ambiente real que contenha certificados legados emitidos exigirá um plano assistido, pois o schema antigo não congelava os dados de todos os campos atuais. O `down()` do legado permanece deliberadamente sem remoção das colunas ou registros.
