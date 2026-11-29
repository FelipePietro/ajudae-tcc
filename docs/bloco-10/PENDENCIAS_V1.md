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
