# Bloco 10 — Plano e execução da integração local

29 de novembro de 2026. Fases 1–3 concluídas no clone independente local `%LOCALAPPDATA%/Ajudae/Bloco-10-2026-11-29/ajudae-v1`, branch `integracao/ajudae-v1`. A base é `74609bfd03cfbdbfa8dbfdcaf603c5dabd91794e`. O HEAD funcional validado é `875166ac107252b2522e97405c3c2f5e19a7edf2`. O commit de entrega acrescenta apenas os relatórios e o registro central. O ZIP de delta registra o SHA de entrega no manifesto.

| Ordem | Entrada | Resultado local |
| --- | --- | --- |
| 1 | Felipe · `4fec7ee` | Merge `53a9825adf3a11d7983728fdb56f5944f384ae40`. |
| 2 | João Pedro · `18a4d3e` | Merge `c3ccbaccaac49f8bcff71f4f192fe38eac4ecc5b`. Dois conflitos textuais resolvidos e conferidos com ambos os pais. |
| 3 | Enrico · `3d929d2` | Merge `6b1f47628d2eb397cb4827829bc39cffbcd7081f`. Revisados os pontos de gestão de Eventos conciliados automaticamente. |
| 4 | Luiz Miguel · `4e30811` | Merge `e8d9120e8f4e61d3868906f0501cb2cf078942be`. Revisados contratos e regressões compartilhados. |
| 5 | Correções recuperadas | `78c20bc52fb3f39de5fc73a9f5245d32cfeb6188`, somente três caminhos funcionais do delta de QA. |
| 6 | Whitespace | `875166ac107252b2522e97405c3c2f5e19a7edf2`, somente as 26 linhas apontadas no diff. |

O checkout principal permaneceu na `dev`, com suas alterações locais. A auditoria e a composição foram feitas com objetos locais. Fases 4–10 permanecem fora da autorização desta rodada. [Parecer pré-merge](AUDITORIA_PRE_MERGE.md) · [Conflitos e comparação](MAPA_DE_CONFLITOS.md) · [Pendências](PENDENCIAS_V1.md)

## Validação sem conexão com banco

A aplicação inicializou com conexão padrão deliberadamente sem configuração ou driver correspondente, porta de fallback inacessível, cache e sessões em memória e chave exclusiva do processo. O checkout não possui `.env` ou `.env.testing`. A compilação ocorreu no clone isolado e o inventário de rotas foi gerado nos dois modos.

| Verificação | Resultado |
| --- | --- |
| Git | `git fsck --strict --no-dangling` e `git diff --check 74609bf HEAD` aprovados após normalização pontual. A árvore funcional preserva as contribuições do candidato histórico. O conjunto importado ficou restrito aos quatro SHAs aprovados. |
| Composer | 126 pacotes do vendor local conferidos por nome, versão e referência com o lockfile. Arquivos Composer idênticos à base. Autoload reconstruído no clone, `validate --no-check-publish` e `check-platform-reqs` aprovados. O aviso PSR-4 já conhecido do componente `botao-primario.php` permaneceu. |
| npm e Vite | `npm ci --offline --ignore-scripts --no-audit --no-fund` instalou 61 pacotes. `npm run build` compilou 48 módulos com Vite 8.4.0. |
| Sintaxe e Blade | `php -l` em 66 arquivos, `node --check` em 18 e `artisan view:cache` aprovados. |
| Inventário | 356 entradas no modo integrado e 251 no demonstrativo. Cada um registrou 173 entradas sob `api/v1/*`. Entre as rotas confirmadas estão `/cadastro/ong`, `/perfil/editar`, `/perfil/preferencias`, `/gestao/eventos/intencao`, `/admin/antecedentes/renovacoes`, `/admin/conclusoes-padrinho` e `/conta/notificacoes/dados`. |
| PHP integrado sem banco | `--testsuite Unit` com 12 testes e 124 asserções. Grupo auxiliar de HTTPS de proxy, CORS, formatos e memória de imagem e página inicial com 10 testes e 55 asserções. O primeiro ensaio auxiliar excedeu 128 MiB ao gerar a imagem sintética antes do trecho testado. O reteste iniciou PHP com 512 MiB e manteve o limite interno de 128 MiB na validação da imagem. |
| PHP demonstrativo | Filtro `Visual.*Test` com 80 testes e 3.004 asserções. `ContextualBrandNavigationTest` com 5 testes e 275 asserções. |
| JavaScript | `node --test --test-isolation=none --test-concurrency=1` com os arquivos `tests/Frontend/*.mjs`, incluindo `managed-events.mjs`. 105 aprovados, zero falhas ou ignorados. Os helpers Blade rodaram em modo demonstrativo pelo PHP do Laragon. |
| Pint | `--test` em 30 PHP não Blade. Apontou três arquivos da entrega individual, idênticos aos da árvore funcional histórica, em `AntecedentesController.php`, `DocumentoPessoaController.php` e `JustificativaParticipacaoService.php`. Os desvios de estilo ficaram registrados. A primeira chamada usou uma opção indisponível e foi substituída pelo comando suportado. |

Total aprovado nesta rodada sem banco de dados, 107 testes PHP e 3.458 asserções, além de 105 testes JavaScript. Os números incluem somente os ensaios finais aprovados, com agrupamentos acima. O resultado mede composição, sintaxe, construção e verificações sem banco. A autorização de produção depende também de persistência, concorrência, armazenamento externo e homologação real.

## Próxima rodada

A Fase 4 depende de autorização expressa para criar instância e schema descartáveis, aplicar migrations somente nessa instância e executar testes que gravam dados sintéticos. MySQL 8.4 em porta separada de 3306, com usuário limitado ao schema, datadir próprio e sem credenciais persistentes. Confirmar conexão efetiva do Laravel por schema, host/porta, UUID e datadir antes de qualquer escrita. O armazenamento privado e a sessão de QA devem pertencer ao ambiente descartável.

1. Ensaiar instalação limpa e atualização incremental, incluindo a migration `2026_11_26_000001_create_evento_criacao_idempotencia.php`. Conferir índices, FK nullable e rollback com dados sintéticos. Preparar outra instância explicitamente reservada para `LegacyCertificateMigrationTest` e suas travas próprias.
2. Rodar primeiro `Bloco9WebDocumentReviewTest`, `Bloco9WebAccountOperationsTest`, `IntegratedNavigationTest`, `Bloco9EventManagementTest`, `Bloco9WebEventParticipationTest`, `Bloco81PrivacyNotificationsTest` e `Bloco81WebCertificateTest`. Depois rodar as suítes dos demais domínios separadas por modo e os ensaios concorrentes por conexão.
3. Homologar cadastro de Pessoa e ONG, documentos e QA-R01/R02, pré-preenchimento e persistência de perfil e preferências, Evento → Agenda → candidatura → seleção → participação → XP e certificado. Acrescentar designação e vínculo, granularidade administrativa, isolamento de notificações, LGPD e exclusão reversível. Conferir navegador a 360, 768 e 1280 px.
4. Tratar autorização de publicação separadamente, após comprovar contenção P0, validar o candidato e aprovar o plano de rollback.

As migrations, seeders, testes com `RefreshDatabase`, testes integrados de persistência, concorrência e homologação em navegador permanecem pendentes. O MySQL principal, Railway, credenciais externas e referências remotas ficaram fora da execução.

## Fase 7.5 — Higienização, segurança e preparação do repositório

A Fase 7.5 é obrigatória após o GO da homologação em navegador e antes da consolidação na dev. A autorização atual, condicionada ao GO, abrange inventário, auditoria de referências e autoria, triagem de segurança e proposta de preservação, arquivamento e remoção. A execução de exclusões exige aprovação específica do proprietário após a revisão desses entregáveis.

Consulte a [diretriz permanente de higienização](DIRETRIZ_HIGIENIZACAO.md). Durante a homologação, os relatórios e as evidências permanecem disponíveis para diagnóstico e rastreabilidade.


A preparação autorizada está disponível no [inventário](INVENTARIO_HIGIENIZACAO.md), no [plano de higienização](PLANO_HIGIENIZACAO.md) e na [auditoria de autoria](AUDITORIA_AUTORIA.md).
