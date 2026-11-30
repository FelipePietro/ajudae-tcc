# Bloco 10 — Pendências da V1

29 de novembro de 2026. Auditoria funcional estática das quatro entregas e da base `74609bf`. A classificação descreve a ação restante.

| Classe | Ação |
| --- | --- |
| A | Bloqueia a construção do candidato. Nenhum caso A permaneceu após o saneamento. |
| B | Correção necessária na composição. Os casos B desta rodada foram incorporados localmente. |
| C | Validar após integração, com ambiente descartável ou jornada de navegador. |
| D | Trabalho necessário antes da publicação. |
| E | Evolução ou decisão complementar de produto. |

## Felipe · Identidade e cadastros

| ID | Classe | Evidência, dependência e próxima verificação |
| --- | --- | --- |
| ID-01 · RN001/RN009 | C | `routes/identity.php`, `WebPessoaRegistrationController` e `WebOngRegistrationController` ligam formulários ao cadastro real. O formulário de ONG é multipart, serve visitante e redireciona conta autenticada. Testar criação pendente, menor/duplicidade, upload privado e compensação de erro. Suítes `Bloco81WebPessoaRegistrationTest` e `Bloco9WebOngRegistrationTest`. |
| ID-02 · RN006/RN032/RN033 | C | Entradas Web usam `ResolveWebAccount` e sessão tipada. Login, logout, troca de senha e token CSRF preservados. A API mantém Bearer. Rodar com persistência para verificar invalidação de sessão e tokens, expiração e ausência de efeitos em outra identidade. |
| ID-03 · RN002–RN005 | C | `person-validation.js`, `person-sponsorship.js` e parciais privadas usam o titular da sessão, com download autorizado no servidor. A policy de Luiz trata o escopo administrativo de QA-R01/R02. Validar o cruzamento titular, analista, renovação, posse do caso, correção e vínculo de padrinho. |
| ID-04 · RN007–RN011 | C | Promoção e gestão de vínculos/designação consomem a sessão, as capacidades e os endpoints de gestão existentes. Testar convite, aceite, troca antes do início e impedimentos por vínculo inativo, Evento de outra ONG ou iniciado. Cobertura em `OrganizadorWorkflowTest` e `Bloco9WebEventParticipationTest`. |
| ID-05 | D | Recuperação pública de senha de Pessoa e ONG depende de canal verificado e contrato de emissão, revogação e recuperação. Armazenamento externo de documentos e imagens depende da homologação privada. |

## João Pedro · Perfis e gamificação

| ID | Classe | Evidência, dependência e próxima verificação |
| --- | --- | --- |
| PF-01 · RN032 | B · corrigido | A branch individual deixava ao cliente o preenchimento inicial. Recuperados `editableData` e imagem no controller para Pessoa/ONG, renderização de preferências como texto e regressões em `IntegratedNavigationTest`. A área privada preservou o CSRF e o ID do titular no merge. |
| PF-02 · RN002/RN032 | C | `account-profile.js` usa GET próprio, PATCH identificado e endpoints de imagem. `account-preferences.js` usa catálogos e recursos associados ao titular. `SessionPagesController` monta projeções públicas reduzidas. Testar pré-preenchimento, mutation, recarga, remoção de imagem, negação entre titulares, caracteres especiais e perfil de conta pendente. Há cobertura de contratos e Blade. A branch não introduziu uma suíte focal dos dois módulos JavaScript. |
| PF-03 · RN025–RN029 | C | O perfil consome XP e confiabilidade da própria conta. Ranking e certificados vêm da base por rotas independentes. Revalidar ciclo presença → Agenda → XP → Evento → certificado, ranking por XP e monitoria estudantil. Cobertura existente em `XpCampanhaRankingTest`, `AvaliacaoConfiabilidadeTest` e `Bloco81WebCertificateTest`. |
| PF-04 · RN025/RN029 | E | Níveis, badges, estorno excepcional e retificação dependem de decisão de produto. |

## Enrico · Eventos e candidaturas

| ID | Classe | Evidência, dependência e próxima verificação |
| --- | --- | --- |
| EV-01 · QA-01/05 · D02 | C | `WebEventManagementController` e `EventoManagementService` reservam intenção e persistem Evento com Agendas em transação. Repetir o teste de duas sessões com mesma chave, divergência de payload, resposta perdida, espaço da aba indisponível e compensação de banner. |
| EV-02 · QA-02/03/04/06 · RN012–RN016 | C | `PublicEventPagesController` projeta capa e disponibilidade por Agenda. O editor envia mudanças parciais e preserva segundos quando nada mudou. A gestão apresenta confiabilidade separada do match. O detalhe bloqueia candidatura quando todas as opções são inelegíveis. Repetir os casos em PHP 8.4, sob sessão expirada, lote cheio e falha da consulta de elegibilidade. |
| EV-03 · RN011–RN015/RN024 | C | `CandidaturaService` mantém estado e locks de Evento/Agenda. `Bloco9EventManagementTest` cobre criação conjunta e edições. O contrato mantém reanálise em alteração sensível, vagas independentes e encerramento em conjunto com participação. Executar última vaga concorrente e rejeição fora da janela em MySQL. |
| EV-04 · migration de idempotência | C | `2026_11_26_000001_create_evento_criacao_idempotencia.php` adiciona tabela e PK composta por tipo, id do ator e hash da chave. Os hashes são fixos de 64 caracteres. A FK nullable usa o BIGINT UNSIGNED de `evento.evento_id` criado antes e `ON DELETE SET NULL`. `down()` remove a tabela e os registros de replay, com efeito a medir em ensaio descartável. Validar schema limpo, atualização incremental, recriação após rollback, índice, conflito concorrente e replay após exclusão de Evento. |

## Luiz Miguel · Participação e administração

| ID | Classe | Evidência, dependência e próxima verificação |
| --- | --- | --- |
| PA-01 · RN017–RN024 | C | `WebParticipationController`, `WebEventParticipationController` e operações de gestão conectam histórico, presença/ausência, monitoria, justificativas, avaliações e fechamento à sessão. A justificativa preserva ocorrência e autoria. D03 permite fechar Agenda resolvida com monitoria pendente e revalida estudante no certificado. Testar escopo e estados terminais com MySQL. |
| PA-02 · QA-R01/R02 · RN002/RN003/RN032 | C | `Bloco9WebDocumentReviewTest` em `4e30811` cobre PDF privado, auditoria `documento.download`, decisão persistida e projeção do link conforme atribuição vigente. Reexecutar fila, download e decisão com outro analista, atribuição expirada e conta sem capacidade. |
| PA-03 · RN005/RN006/RN009/RN011/RN026/RN034 | C | Módulos administrativos são chamados por moderação e participação. Filas preservam capacidades distintas para validação de Pessoa/ONG, Eventos, conclusão de padrinho, campanhas, LGPD e log. Checar autorização cruzada, granularidade e auditoria do motivo. |
| PA-04 · RN006 | D | `GET /admin/usuarios` já está registrado, mas a interface mantém estado de consulta indisponível. Delimitar diretório, dados mínimos e capacidade com produto antes de implementar. |

## Frentes complementares

| ID | Classe | Evidência, dependência e próxima verificação |
| --- | --- | --- |
| CP-01 · Oliver · RN008–RN011 | C | Painel e gestão institucionais permanecem ligados às operações de cadastro, designação e moderação distribuídas nas entregas. Confirmar que o designado opera só o Evento atribuído e que a ONG proprietária mantém as capacidades. |
| CP-02 · Pedro Henrique · RN031 | C | A caixa Web usa destinatário autenticado via relação polimórfica. A suíte `Bloco81PrivacyNotificationsTest` cobre listagem e leitura para titular. Gatilhos persistentes foram encontrados em alterações e cancelamentos de Evento/Agenda, seleção, moderação de Evento, renovação de antecedentes, padrinhos, promoções e vínculos. Revalidar envio, leitura e remoção com id numérico igual em Pessoa e ONG, destinatários afetados e ausência de duplicidade. |
| CP-03 · RN006/RN031 | D | A revisão local não localizou um gatilho de lembrete de Evento abandonado aguardando finalização. Confirmar a lacuna na auditoria de notificações da V1 e implementar somente em rodada própria. |
| CP-04 · Pedro Henrique · RN032–RN034 | C | A base oferece protocolos do titular, fila LGPD com capacidades de ler e responder, exclusão reversível e auditoria reduzida. Validar atribuição, transição, revogação de sessão, desistência do pedido em sete dias e ausência de dados de terceiros. |
| CP-05 · RN003/RN033 | D | Retenção e expurgo físico, anonimização definitiva e storage externo seguem para validação e autorização próprias. |

D01–D05 permanecem como no contrato aprovado. D06–D10 ficam em suas frentes de decisão e homologação. O incidente de exposição é bloqueador de publicação e permanece no [parecer de segurança](AUDITORIA_PRE_MERGE.md). As referências funcionais são o [Catálogo Web](../bloco-9/CATALOGO_WEB.md), os [contratos de Eventos](../bloco-9/CONTRATOS_F2_EVENTOS.md) e os [contratos de participação](../bloco-9/CONTRATOS_PARTICIPACAO.md).

## Reteste das Fases 4–6 · 29/11/2026

O candidato passou pela suíte MySQL, HTTP local e concorrência em instâncias isoladas. A classificação abaixo mantém os IDs e as classes originais. A cobertura é detalhada na [matriz RN001–RN034](MATRIZ_RN001_RN034.md) e nos [resultados](RESULTADOS_TESTES.md).

| ID | Estado após a rodada |
| --- | --- |
| ID-01 | Cadastro Pessoa e ONG, menoridade, duplicidade, status pendente, multipart privado e ausência de autenticação automática exercitados. Completar a jornada em navegador. |
| ID-02 | Sessão tipada, CSRF, revogação por alteração de senha, logout e negação entre titulares retestados. Exercitar continuidade e expiração em navegação completa. |
| ID-03 | Fluxos de validação e padrinho retestados. Inclui QA-R01/R02 e concorrência de aceite. |
| ID-04 | Promoção, vínculos e escopo operacional aprovados nas suítes. Jornada integrada institucional na Fase 7. |
| ID-05 | Recuperação pública das duas identidades e homologação de armazenamento externo permanecem antes da publicação. |
| PF-01 | Correção histórica confirmada no HTML inicial dos dois perfis e em testes focais de carregamento. |
| PF-02 | P1 corrigido e retestado. Complemento opcional pode ser limpo. Perfil, foto, preferências, titularidade e projeções exercitados. |
| PF-03 | XP, confiabilidade, ranking e certificados passaram nas suítes de domínio. Concorrência de XP e certificado confirmada. Homologação complementar D07–D09 continua. |
| PF-04 | Níveis, badges e retificação continuam como decisão ou evolução posterior. |
| EV-01 | Criação idempotente concorrente aprovou uma intenção, um Evento, duas Agendas e um banner. Divergência retornou 409. |
| EV-02 | QA-02/03/04/06 retestados nas suítes de eventos, participação e JavaScript. Caminho real da UI após perda de elegibilidade segue para Fase 7. |
| EV-03 | Validação de capacidade por Agenda, seleção humana, reanálise, desistência e histórico retestados. Uma última vaga na corrida A. |
| EV-04 | Instalação limpa, incremental, rollback focal, reaplicação, unicidade e FK validados. |
| PA-01 | Presença, ausência, justificativas, fechamento, avaliação e D03 retestados. Jornadas completas e permissão operacional por UI seguem para homologação. |
| PA-02 | QA-R01/R02 aprovados na suíte priorizada e por sessões HTTP reais. |
| PA-03 | Granularidade das operações administrativas preservada. Retestar as filas completas na Fase 7. |
| PA-04 | Diretório de usuários depende de decisão sobre escopo, dados mínimos e capacidade de administração. |
| CP-01 | Cadastro, designação e moderação institucional no recorte automatizado. Fase 7 completa a jornada institucional. |
| CP-02 | Isolamento da caixa por tipo e ID retestado no MySQL Web. Seleção, alteração, cancelamento, vínculos e validações têm cobertura funcional no recorte da suíte. |
| CP-03 | Lembrete de Evento abandonado aguardando finalização continua lacuna de produto. |
| CP-04 | Atribuição e conclusão de protocolo, separação de capacidades, auditoria e exclusão reversível validadas no recorte exercitado. |
| CP-05 | Expurgo e anonimização definitiva, retenção externa e S3 permanecem fora da homologação local. |

O parecer GO se limita à Fase 7. Publicação depende da contenção P0 externa e das etapas posteriores de homologação e autorização.

A [diretriz permanente de congelamento](DIRETRIZ_CONGELAMENTO_ESCOPO.md) delimita o tratamento das pendências. Funcionalidades ausentes ficam para decisão. A próxima fase de fechamento será de conformidade e estabilização.

## Fase 7 e preparação da Fase 7.5 · 29/11/2026

- ID-01 a ID-04, PF-01 e PF-02, EV-01 a EV-04, PA-01 a PA-03 e CP-01 a CP-04 receberam evidência de navegador nos recortes descritos no [relatório da Fase 7](HOMOLOGACAO_NAVEGADOR.md). Apadrinhamento e algumas variações de participação continuam com cobertura complementar nas suítes anteriores.
- PF-03 foi exercitada com uma concessão de XP, ranking e certificado no Evento da jornada. PF-04 e D07–D10 preservam os encaminhamentos anteriores.
- ID-05, PA-04, CP-03 e CP-05 continuam em aberto. A contenção do incidente externo P0, o armazenamento externo, a versão oficial do TCC e o tratamento das divergências acadêmicas precisam de confirmação.
- A Fase 7 recebeu GO local para preparar a Fase 7.5. A [diretriz permanente](DIRETRIZ_HIGIENIZACAO.md) exige inventário e aprovação específica antes de qualquer remoção e antes da consolidação na dev.
