# Bloco 10 — Resultados das Fases 4–6

29/11/2026. Candidato funcional testado em `4fbad48e50e6e98da2bd08ecb6ec063372359c8d`, branch local `integracao/ajudae-v1`. O commit de entrega acrescenta a documentação. O [ambiente descartável](AMBIENTE_DESCARTAVEL.md) descreve os PIDs e a prova da conexão. A [validação das migrations](VALIDACAO_MIGRATIONS.md) cobre instalação limpa, incremental, rollback focal, FK e upgrade legado.

**GO para iniciar a Fase 7.** Persistência, autorização e concorrência passaram no recorte integrado. A falha P1 de complemento de perfil foi corrigida e retestada. A homologação completa de navegador e a autorização de publicação são etapas próprias.

## Suítes executadas

| Suíte e comando | Modo e ambiente | Testes | Asserções | Falhas, erros, ignorados | Duração |
| --- | --- | ---: | ---: | --- | --- |
| Prioritária · `php -d extension=pdo_sqlite -d memory_limit=512M vendor/bin/phpunit --do-not-cache-result` e os 12 arquivos prioritários | Web integrado, porta 33440, `ajudae_tcc_testing`, com SQLite em memória nos casos explícitos. Entrada `46d4a18`. | 106 | 1.820 | 0 / 0 / 0 | 150,6 s |
| Integrada final · mesmo comando, classes Feature integradas e `tests/Unit` | Porta 33440, mesmo schema. Casos explicitamente SQLite ficaram em memória. `4fbad48`. | 277 | 3.414 | 0 / 0 / 0 | 179,1 s |
| Demonstrativa final · mesmo comando, classes `Visual*`, `ContextualBrandNavigationTest` e `OngPublicNavigationTest` | `AJUDAE_DEMO=true`, `AJUDAE_WEB_AUTH=false`. Config de QA, casos de fixture sem MySQL persistido. `4fbad48`. | 91 | 3.631 | 0 / 0 / 0 | 37,6 s |
| Certificado legado final · mesmo comando com `LegacyCertificateMigrationTest.php` e `RUN_CERT_UPGRADE_TEST=1` | 3307, schema `ajudae_tcc_upgrade_testing` e travas originais. `4fbad48`. | 1 | 8 | 0 / 0 / 0 | 8,8 s |
| JavaScript · `node --test --test-isolation=none --test-concurrency=1 --test-reporter=tap`, todos os `tests/Frontend/*.mjs` | Inclui os helpers de Blade em modo demonstrativo e os três focais novos. `4fbad48`. | 108 | — | 0 / 0 / 0 | 19,4 s |

As classes prioritárias executadas foram `Bloco9WebDocumentReviewTest`, `Bloco9WebAccountOperationsTest`, `IntegratedNavigationTest`, `Bloco9EventManagementTest`, `Bloco9WebEventParticipationTest`, `Bloco81PrivacyNotificationsTest`, `Bloco81WebCertificateTest`, `Bloco81WebPessoaRegistrationTest`, `Bloco9WebOngRegistrationTest`, `OrganizadorWorkflowTest`, `XpCampanhaRankingTest` e `AvaliacaoConfiabilidadeTest`. A regressão acrescentou as classes dos mesmos domínios, listadas por regra na [matriz](MATRIZ_RN001_RN034.md).

Para contabilizar cobertura, os 106 casos prioritários são um subconjunto da suíte integrada e os três focais JavaScript são parte dos 108. A execução legada foi separada para preservar sua instância dedicada. Os históricos de 277 integrados e 91 demonstrativos foram mantidos. JavaScript cresceu de 105 a 108 por três regressões novas. Os 107 PHP sem banco da Fase 3 permanecem referência da rodada anterior.

## HTTP real e estado persistido

Dois servidores PHP em loopback, 8810 e 8811, com sessões independentes. Schema `ajudae_b10_web` na 33441. A regressão final exercitou 13 cenários, sendo sete jornadas focais e seis concorrentes. Os códigos conferidos incluíram 200, 201, 204, 302, 401, 403, 404, 409, 419 e 422.

| Jornada focal | Evidência |
| --- | --- |
| Autorização, CSRF e fronteira Web/API | 401 anônimo ou sessão Web no Bearer, 403 entre titulares e ONG na área Pessoa, 419 sem CSRF e 404 em perfil público de conta pendente. |
| Perfis Pessoa e ONG | Dados iniciais no HTML, PATCH e recarga, gravação e remoção de fotos via multipart. Três tipos de preferências com duplicidade rejeitada. Preenchidos caracteres especiais e a experiência textual coberta pelo JavaScript. O complemento foi gravado e limpo com `IS NULL` confirmado por consulta. |
| QA-R01 e QA-R02 | Renovação listada, PDF baixado com hash do sintético, log com autor, decisão persistida e Pessoa aprovada. Documento inicial sem link antes da posse e negado a outro analista e após expiração. Titular autorizado no recorte. Projeção administrativa sem path privado. |
| Notificações e LGPD | Pessoa e ONG com o mesmo ID numérico receberam avisos distintos. Marcação repetida preservou a caixa alheia. Remoção própria e negação cruzada passaram. Protocolo foi aberto, isolado, atribuído e finalizado. Administrador leitor recebeu 403 ao tentar atribuir. |
| Senha, sessões e logout | Troca persistiu nova versão de autenticação e invalidou duas sessões. Nova autenticação funcionou, seguida de logout e 401. |
| Cadastros Pessoa e ONG | Menor e duplicidade recusados. Ambos os cadastros válidos deram 201, estado pendente e ausência de sessão automática. O PDF institucional multipart persistiu com o SHA-256 esperado no metadado. |
| Exclusão reversível | Pedido persistido, duas sessões invalidadas. Sessão posterior limitada a Minha conta. Cancelamento limpou a data de exclusão e preservou a Pessoa. |

## Concorrência

Em cada corrida, um processo auxiliar segurou o lock da linha pertinente enquanto dois processos PHP independentes emitiram requisições. O observador MySQL confirmou dois IDs de conexão esperando o lock. A consulta posterior usou outra conexão. Os dados são sintéticos.

| Caso | Sessões MySQL | HTTP | Estado confirmado |
| --- | --- | --- | --- |
| A · Última vaga | 523 e 524 | 409 e 200 | Uma aprovação. Nova candidatura direta na Agenda cheia recebeu 409. |
| B · Criação idempotente com multipart | 542 e 544 | 201 e 201 | Mesmo Evento, uma intenção, duas Agendas, um banner. Vagas das Agendas somaram cinco e total do Evento permaneceu informativo. Payload divergente retornou 409. |
| C · Fechamento com XP | 567 e 568 | 200 e 409 | Uma transação de XP, saldo 100. Agenda pôde fechar com monitoria pendente. Justificativa exigida na regularização posterior, conforme D03. |
| D · Certificado | 612 e 613 | 200 e 200 | Mesmo código, uma emissão de 60 minutos, PDF negado a terceiro e verificação pública minimizada. |
| E · Avaliação | 593 e 594 | 201 e 409 | Uma avaliação persistida por Pessoa e Evento. Fechamento após a avaliação passou. |
| E · Apadrinhamento | 640 e 641 | 409 e 200 | Um aceite ocupa a última vaga, mantendo o total de dois vínculos ativos. |

As esperas concorrentes ficaram entre 4,55 e 4,67 segundos sob o bloqueio de ensaio. Os ensaios repetidos após ajustes de ambiente não foram somados como novos casos. [Registro de falhas e correções](REGISTRO_DE_FALHAS.md)

## Qualidade e integridade

- Vite 8.4.0 com 48 módulos. SHA-256 do manifesto Vite `77c47a69e0309722c31a15b4b79b86e945d8fa93e49187ddf3f112bafb28aadc`. A compilação Blade passou.
- Sintaxe de 66 PHP e 19 JavaScript. Pint passou nos PHP do delta acumulado de integração, com os três arquivos anteriores normalizados. Composer em modo PSR-4 estrito e `check-platform-reqs` passaram.
- 356 rotas no modo integrado, 251 no demonstrativo e 173 rotas API em cada modo. Rotas Web e API sem alteração nesta rodada.
- `git fsck --strict --no-dangling` e `git diff --check 46d4a18 HEAD` aprovados. O delta inicia em `46d4a18` e contém uma correção funcional P1, três testes JavaScript focais e ajustes técnicos em dois commits separados. [Falhas e commits](REGISTRO_DE_FALHAS.md)

## Parecer e limites

A [matriz de regras](MATRIZ_RN001_RN034.md) registra 23 regras validadas no recorte local, oito parcialmente validadas, duas dependentes de homologação externa e uma com correção retestada. Os 34 registros preservam D01–D05 e as pendências D06–D10. As jornadas prioritárias da Fase 7 são cadastro e privacidade, revisão documental, perfil após recarga, gestão institucional e Evento → Agenda → candidatura → participação → XP → certificado.

Nenhuma decisão nova bloqueia a Fase 7. Antes de publicação, a equipe proprietária precisa confirmar a contenção P0 externa, homologar o armazenamento externo e deliberar sobre as pendências de produto, incluindo CP-03 e PA-04. A migração dos certificados já emitidos em schema legado depende de plano assistido se houver esses dados no ambiente de destino.

A revisão do delta antes do encerramento confirmou aderência à [diretriz permanente de congelamento](DIRETRIZ_CONGELAMENTO_ESCOPO.md). Ela foi armazenada na branch isolada e vinculada ao `AGENTS.md`. A Fase 9 fica definida como conformidade funcional e documental, estabilização e fechamento da V1.

## Fase 7 — Regressão final e navegador · 29/11/2026

Os resultados abaixo foram executados novamente sobre a árvore funcional `b106c19`, em PHP 8.4.28. PHPUnit integrado e demonstrativo usaram a instância descartável `127.0.0.1:33452`, schema `ajudae_b10_browser_suite`, com seleção dos grupos de testes usada nas Fases 4–6.

| Verificação | Resultado |
| --- | --- |
| PHPUnit integrado | 277 aprovados, 3.414 asserções, zero falhas. 293.430 ms. |
| PHPUnit demonstrativo | 91 aprovados, 3.631 asserções, zero falhas. 106.462 ms. |
| Node | `node --test --test-isolation=none --test-concurrency=1` nos arquivos de `tests/Frontend`. 108 aprovados, zero falhas e ignorados. 14.703 ms. |
| Navegador | 26 cenários distintos aprovados em Edge 158 e MySQL na porta 33451. Percursos repetidos foram contados uma vez. |
| Build | `npm run build`, Vite 8.4.0, 48 módulos. Manifesto com SHA-256 idêntico ao usado no navegador. |
| Blade, Pint e Composer | `artisan view:cache`, Pint no delta PHP acumulado e `composer check-platform-reqs` aprovados. |
| Sintaxe e rotas | 66 PHP e 19 JavaScript sem erros. 356 rotas integradas, 251 demonstrativas e 173 API em cada modo. |
| Git | `git fsck --strict --no-dangling` e `git diff --check` aprovados. |

O upgrade legado e os ensaios simultâneos permanecem documentados nas Fases 4–6. A presente rodada revalidou idempotência, critérios de seleção, autorização e persistência pelas jornadas descritas. Os dados, a configuração e as evidências brutas de QA foram mantidos fora do repositório. [Homologação em navegador](HOMOLOGACAO_NAVEGADOR.md)

O servidor Laravel e as duas instâncias MySQL desta rodada foram desligados. Os PIDs 9152, 19096 e 17616 deixaram de existir e as portas 8820, 33451 e 33452 ficaram sem listeners. Datadirs e evidências locais foram preservados.

Os logs dos dois MySQL registraram recebimento de SHUTDOWN, encerramento normal e Shutdown complete.
