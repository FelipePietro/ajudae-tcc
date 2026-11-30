# Contratos da API Bearer

## Convenções

- A API versionada usa `/api/v1`. `GET /api/health` é a verificação simples de disponibilidade. Há algumas rotas legadas `/api/ong/*`; não as confunda com o contrato versionado.
- Login e cadastro de Pessoa/ONG devolvem `token` e `token_type: Bearer`. Envie `Authorization: Bearer <token>` nos endpoints privados e descarte o token no logout. Nunca coloque tokens em URL, logs, repositório ou armazenamento legível por scripts de terceiros.
- Em frontend de outra origem, a origem exata precisa constar em `CORS_ALLOWED_ORIGINS`; o valor padrão é nenhum. CORS não concede autorização. Os fluxos de API usam Bearer, não cookies de sessão cross-site.
- Respostas de sucesso usam o envelope `success/data/message`; erros podem trazer `message/errors`. Trate `401` como sessão inválida, `403` como falta de permissão, `404` como recurso inexistente ou não público, `409` como conflito de estado e `422` como payload inválido. Não use `404` para inferir existência de registros privados.
- Coleções paginadas expõem os metadados do paginador Laravel; onde aceito, `per_page` é limitado a 100. Confira filtros específicos no endpoint antes de montar a interface.
- Uploads são `multipart/form-data`: campo `arquivo` para documentos, campo `imagem` para fotos/logos/banners. Envie um arquivo real, não um caminho local em JSON.

## Autenticação e perfis

| Perfil/uso | Método e caminho | Autenticação | Dados mínimos / resultado |
| --- | --- | --- | --- |
| Pessoa: cadastro | `POST /api/v1/pessoas/register` | Pública | Dados pessoais obrigatórios, `login_pessoa`, `senha_pessoa` e confirmação, `aceitou_termos`, `pfp_pessoa_link`; retorna token e perfil privado. CPF deve ser válido. |
| Pessoa: login/logout/perfil | `POST /api/v1/pessoas/login`, `POST /api/v1/pessoas/logout`, `GET /api/v1/pessoas/me` | Login público; demais Bearer Pessoa | Login: `login_pessoa`, `senha_pessoa`. Logout revoga o token atual. |
| ONG: cadastro | `POST /api/v1/ongs/register` | Pública | Dados da ONG, endereço, responsável, `login_ong`, `senha_ong` e confirmação, `aceitou_termos`, `pfp_ong_link`; retorna token. CNPJ/CPF devem ser válidos. |
| ONG: login/logout/perfil | `POST /api/v1/ongs/login`, `POST /api/v1/ongs/logout`, `GET /api/v1/ongs/me` | Login público; demais Bearer ONG | Login: `login_ong`, `senha_ong`. |
| Perfis públicos | `GET /api/v1/pessoas`, `GET /api/v1/pessoas/{id}`, `GET /api/v1/ongs`, `GET /api/v1/ongs/{id}` | Pública | Pessoa pública = voluntário aprovado; não espere campos privados ou documentos. |

## Validação, documentos e antecedentes

| Perfil/uso | Método e caminho | Autenticação | Dados mínimos / resultado |
| --- | --- | --- | --- |
| Estado da própria validação | `GET /api/v1/pessoas/me/validacao` | Pessoa | Mostra status e documentos permitidos ao titular. |
| Reenvio | `POST /api/v1/pessoas/me/validacao/reenviar` | Pessoa | Reenvia após correção/reprovação, respeitando bloqueio e workflow. |
| Upload documental | `POST /api/v1/pessoas/me/documentos/{tipo}` | Pessoa | `tipo`: `documento_identidade`, `antecedentes_criminais` ou `cnh`; `arquivo` PDF/JPEG/PNG até 10 MiB. O novo documento substitui logicamente a versão ativa. |
| Download documental | `GET /api/v1/documentos/{documento}/download` | Titular ou Admin autorizado | Bytes privados; não monte URL pública permanente. |
| Antecedentes próprios | `GET /api/v1/pessoas/me/antecedentes` | Pessoa | Situação dos antecedentes. Renovação se faz pelo upload de novo documento do tipo correspondente. |
| Fila e detalhe de validação | `GET /api/v1/admin/validacoes-pessoa`, `GET /api/v1/admin/validacoes-pessoa/{pessoa}` | Admin autorizado | A fila inclui voluntários; detalhe serve ao workflow administrativo. |
| Assumir e decidir validação | `POST /api/v1/admin/validacoes-pessoa/{pessoa}/assumir`, `/aprovar`, `/reprovar`, `/solicitar-correcao`, `/reprovar-definitivamente` | Admin com permissão | Assumir cria lock de 24 h; decisões exigem o dono do lock. Motivos são obrigatórios em decisões de correção/reprovação. Conflitos retornam `409`. Cada sufixo usa o mesmo prefixo completo antes de `{pessoa}`. |
| Analisar documento | `PATCH /api/v1/admin/documentos/{documento}/status` | Admin Master ou `usuarios.validar` | `status=aprovado` ou `rejeitado`; `motivo` obrigatório na rejeição. Documento histórico/inativo retorna `409`. Para Pessoa não aprovada exige análise assumida e lock válido; renovação de aprovada não reabre ciclo. |
| Renovação pendente | `GET /api/v1/admin/antecedentes/renovacoes` | Admin autorizado | Consulta administrativa, sem envio automático pelo frontend. |

## ONG, organizador, evento e agenda

| Perfil/uso | Método e caminho | Autenticação | Dados mínimos / resultado |
| --- | --- | --- | --- |
| Solicitar papel organizador | `POST /api/v1/pessoas/me/solicitacao-organizador`, `GET /api/v1/pessoas/me/solicitacao-organizador` | Pessoa elegível | POST exige `justificativa`; GET consulta o status. |
| Avaliar solicitação | `GET /api/v1/admin/solicitacoes-organizador`, `GET /api/v1/admin/solicitacoes-organizador/{solicitacao}`, `POST .../{iniciar-analise|aprovar|reprovar}` | Admin autorizado | Workflow administrativo e conflitos de estado. |
| Vínculo ONG-organizador | `POST /api/v1/ongs/me/convites-organizador`, `GET /api/v1/ongs/me/organizadores`, `DELETE /api/v1/ongs/me/organizadores/{vinculo}`; `GET /api/v1/pessoas/me/convites-ong`, `POST .../{vinculo}/{aceitar|recusar}` | ONG/Pessoa correspondente | Convite, aceite/recusa, listagem e encerramento. |
| Atribuir responsável | `PATCH /api/v1/ongs/me/eventos/{evento}/responsavel` | ONG gestora | Responsável organizador vinculado, conforme regras do evento. |
| Eventos | `GET /api/v1/eventos`, `GET /api/v1/eventos/{id}`, `POST /api/v1/eventos`, `PATCH /api/v1/eventos/{id}` | Leitura pública; escrita por ONG/organizador autorizado | Criação: `nm_evento`, `descricao_evento`, `imagem_evento_link`, `cat_evento_id`, `vagas_evento`, `modalidade_evento`; endereço é exigido para presencial/híbrido. Responsável vem da autenticação, não do payload. |
| Aprovação/finalização | `PATCH /api/v1/eventos/{id}/status`, `POST /api/v1/eventos/{id}/cancelar`, `POST /api/v1/eventos/{id}/finalizar` | Conforme perfil e política | Transições de estado preservam histórico; não representar cancelamento como DELETE. |
| Agendas | `GET /api/v1/eventos/{evento}/agendas`, `POST /api/v1/eventos/{evento}/agendas`, `GET /api/v1/agendas/{id}`, `PATCH /api/v1/agendas/{id}`, `POST /api/v1/agendas/{id}/cancelar`, `PATCH /api/v1/agendas/{id}/finalizar` | Leitura pública quando permitida; escrita pelo gestor | Criação: `data_inicio`, `data_fim`, `vagas_agenda`; finalização controla presença/XP. |
| Inscrição/candidatura | `POST /api/v1/agendas/{id}/inscrever`, `GET /api/v1/minhas-inscricoes`, `GET /api/v1/ongs/{id}/eventos` | Pessoa para candidatura; gestor para seleção | ONG consulta `GET /api/ong/eventos/{id}/candidatos` e decide pelas rotas `/api/ong/candidatos/*`. |
| Presença/desistência | `PATCH /api/v1/inscricoes/{id}/presenca`, `PATCH /api/v1/inscricoes/{id}/status` | Gestor/Pessoa conforme ação | Estado muda sem apagar o registro histórico. |
| Avaliações | `POST /api/v1/eventos/{id}/avaliacao-ong`, `POST /api/v1/eventos/{id}/avaliacoes/{pessoa}` | Participante/gestor elegível | Após os critérios de evento e participação; `409` quando não cabível. |

## XP, padrinhos, certificados e LGPD

| Perfil/uso | Método e caminho | Autenticação | Dados mínimos / resultado |
| --- | --- | --- | --- |
| Ranking e confiabilidade | `GET /api/v1/ranking`, `GET /api/v1/pessoas/{pessoa}/confiabilidade` | Pública conforme visibilidade | Resumos públicos, não dados documentais. |
| Campanhas XP | `GET/POST /api/v1/admin/campanhas-xp`, `PATCH /api/v1/admin/campanhas-xp/{campanha}`, `PATCH .../{campanha}/status` | Admin autorizado | Administração de campanhas; XP da agenda é consolidado por `POST /api/v1/agendas/{id}/consolidar-xp`. |
| Padrinhos | `GET /api/v1/padrinhos/elegiveis`, `POST /api/v1/padrinhos/solicitacoes`, `GET /api/v1/padrinhos/me`, `GET /api/v1/padrinhos/recebidas` | Pessoa elegível | Solicitar com `padrinho_id`; aceitar/recusar/cancelar por `POST .../solicitacoes/{pedido}/{aceitar|recusar|cancelar}`. |
| Acompanhamento | `GET /api/v1/padrinhos/vinculos/{vinculo}`, `POST .../{vinculo}/encerrar`, `POST .../{vinculo}/solicitar-conclusao` | Partes autorizadas | Histórico mantido. Admin consulta/aprova/reprova em `/api/v1/admin/padrinhos/conclusoes`. |
| Certificado | `POST /api/v1/eventos/{id}/certificado`, `GET /api/v1/eventos/{id}/certificado`, `GET /api/v1/certificados/{certificado}/download` | Titular/gestor conforme ação | PDF gerado sob demanda no download, sem arquivo persistido. Resposta privada sem cache público. |
| Verificação | `GET /api/v1/certificados/verificar/{codigo}` | Pública | Consulta por código de verificação; não é download do PDF privado. |
| Solicitação LGPD | `POST /api/v1/solicitacoes-lgpd`, `GET /api/v1/minhas-solicitacoes-lgpd` | Pessoa/ONG autenticada | Admin usa `GET /api/v1/admin/solicitacoes-lgpd` e `PATCH .../{id}/status`. |

## Imagens gerenciadas: nove endpoints

| Entidade | Upload (multipart `imagem`) | Remoção | Leitura pública |
| --- | --- | --- | --- |
| Pessoa | `POST /api/v1/pessoas/{id}/imagem` | `DELETE /api/v1/pessoas/{id}/imagem` | `GET /api/v1/pessoas/{id}/imagem` |
| ONG | `POST /api/v1/ongs/{id}/imagem` | `DELETE /api/v1/ongs/{id}/imagem` | `GET /api/v1/ongs/{id}/imagem` |
| Evento | `POST /api/v1/eventos/{id}/imagem` | `DELETE /api/v1/eventos/{id}/imagem` | `GET /api/v1/eventos/{id}/imagem` |

Upload e remoção exigem titular/gestor autorizado. O arquivo deve ser JPEG, PNG ou WebP íntegro, até 5 MiB, 8.000 px por lado e 25 MP; o backend grava uma versão sanitizada. A resposta de upload inclui `url`, `mime_type` e `size_bytes`. A leitura do objeto gerenciado usa chave controlada pela aplicação, `Cache-Control: public, max-age=300` e `ETag`; após substituição, a URL com `?v=` muda. O GET pode devolver `304` com `If-None-Match`. A visibilidade pública depende do perfil/estado da entidade. Os campos legados `pfp_pessoa_link`, `pfp_ong_link` e `imagem_evento_link` continuam como links fornecidos pelo cadastro; o servidor **não busca** esses URLs externos. Não use link legado como autorização para um recurso privado.

## Participação

### Endpoints vigentes

Sucessos usam `{success: true, message, data}`. Falhas renderizadas pela API usam `{success: false, message, errors}`. `401` cobre falta de autenticação Bearer, `403` cobre escopo e capacidade, `404` cobre registro ausente, `409` cobre conflito de estado e `422` cobre validação de entrada. A tabela aponta os erros característicos de cada operação. As rotas privadas exigem `auth:sanctum` e `bearer.account`, além das restrições por ator descritas abaixo.

| Operação / RN | Método e caminho | Autorização e entrada | Retorno, erros particulares | Implementação / módulo futuro |
| --- | --- | --- | --- | --- |
| Meu histórico · RN017–RN019 | `GET /api/v1/minhas-inscricoes` | Bearer `pessoa` nas jornadas voluntário ou organizador, com `page` e `per_page` de 1–100, padrão 20. | `200`, `data` é lista de inscrições. A consulta usa paginação, mas o envelope da coleção aninhada não expõe `links` e `meta`. `403` para jornada indevida. | `InscricaoController::minhas/porPessoa` e `InscricaoResource` · histórico de inscrições e participações |
| Histórico de Pessoa · RN017/RN032 | `GET /api/v1/pessoas/{id}/inscricoes` | Bearer `pessoa`. Titular com jornada pessoal ou revisor com o caso atribuído por `PessoaPolicy::viewPrivateHistory`. Mesma consulta paginada. | `200`, lista da operação anterior. `404` se a Pessoa não existe. `403` para terceiro sem autorização. | `InscricaoController::porPessoa`, `PessoaPolicy` e `InscricaoResource` · histórico privado |
| Consultar inscrição · RN017/RN032 | `GET /api/v1/inscricoes/{id}` | Titular ou gestor autorizado de Evento no contexto da Agenda. Identificador da inscrição no path. | `200`, objeto `InscricaoResource`, com `agenda` e `pessoa` quando carregadas. `403`/`404`. Visibilidade da carta tem guarda própria. | `InscricaoController::show`, `EventoPolicy::manage/operate` · detalhe do histórico e da operação |
| Registrar presença ou ausência · RN019 | `PATCH /api/v1/inscricoes/{id}/presenca` | Responsável operacional vigente. Envie `presenca` booleano. `carga_horaria` e `observacao` são proibidos. Agenda iniciada, Evento/Agenda ativos e inscrição aprovada ou participando. | `200`, `InscricaoResource` com `presenca`, `presenca_confirmada_em`, `carga_horaria` e status `participou` ou `não participou`. `409` por status, horário ou decisão anterior. `422` por entrada inválida. | `InscricaoController::presenca` e `EventoPolicy::operate` · presença por Agenda |
| Consultar monitoria · RN020/RN029 | `GET /api/v1/inscricoes/{id}/monitoria` | Bearer `pessoa` ou `ong`. Titular com jornada pessoal ou responsável operacional autorizado. | `200`, `data` tem `inscricao_id`, `declarou_estudante`, `status` (`nao_aplicavel`, `pendente`, `validada`, `rejeitada`) e `validado_em` ISO ou nulo. `403`/`404`. | `MonitoriaController::show` e `MonitoriaService::consultar` · monitoria por Agenda |
| Decidir monitoria · RN020/RN023/RN029 | `PATCH /api/v1/inscricoes/{id}/monitoria` | Responsável operacional. `confirmada` booleano obrigatório e `justificativa` string até 2.000 caracteres. A justificativa é exigida no indeferimento ou quando a Agenda já encerrou. Exige estudante declarado com presença confirmada. | `200`, mesmo objeto do GET. A justificativa e o identificador do decisor permanecem na auditoria. `409` para estado incompatível ou decisão já existente. `422` por entrada ou justificativa exigida. | `MonitoriaController::update` e `MonitoriaService::decidir` · monitoria por Agenda |
| Consultar justificativa · RN018/RN032 | `GET /api/v1/inscricoes/{id}/justificativa` | Bearer `pessoa` ou `ong`. Titular ou responsável operacional autorizado. Tratar motivos como texto privado. | `200`, `justificativa_id`, `inscricao_id`, `status`, `motivo`, `motivo_decisao`, `enviada_em` e `decidido_em`. `404` também quando ainda não há justificativa. | `JustificativaParticipacaoController::show`, `JustificativaParticipacaoService` · justificativa de ocorrência |
| Enviar justificativa · RN018/RN019 | `POST /api/v1/inscricoes/{id}/justificativa` | Titular elegível. `motivo` obrigatório, string até 2.000 caracteres. Requer ausência registrada ou desistência que admite penalidade, Evento ativo ou finalizado e Agenda sem cancelamento. | `201`, objeto da justificativa, status `pendente`. `409` por ocorrência não elegível ou pedido existente. `422` por motivo inválido. | `JustificativaParticipacaoController::store` e `JustificativaParticipacaoService::submeter` · justificativa de ocorrência |
| Decidir justificativa · RN018/RN027/RN034 | `PATCH /api/v1/inscricoes/{id}/justificativa` | Responsável operacional que não é o titular. `deferida` booleano e `motivo` string até 2.000 caracteres, obrigatórios. | `200`, objeto da justificativa, status `deferida` ou `indeferida`. O fato histórico é preservado. `404` sem protocolo, `409` por estado ou decisão anterior, `422` por entrada. | `JustificativaParticipacaoController::update` e `JustificativaParticipacaoService::decidir` · justificativa de ocorrência |
| Avaliar voluntário · RN021 | `POST /api/v1/eventos/{id}/avaliacoes/{pessoa}` | Bearer `pessoa` ou `ong` conforme responsável operacional. `nota` inteira de 1–5. Evento ativo, Agendas terminais e presença confirmada em Agenda finalizada. | `201`, `avaliacao_voluntario_id`, `evento_id`, `pessoa_id`, `nota`. `409` por duplicidade, elegibilidade ou estado. `422` para nota inválida ou texto preenchido em `comentario`, `texto` ou `justificativa`. | `AvaliacaoController::voluntario`, `AvaliacaoService::registrarVoluntario` · avaliações de responsáveis |
| Avaliar ONG · RN022/D01 | `POST /api/v1/eventos/{id}/avaliacao-ong` | Voluntário aprovado, titular elegível, Evento de ONG, nota inteira de 1–5. Agendas terminais e presença confirmada em Agenda finalizada. Exige Evento oficialmente finalizado. Aceita envio até sete dias corridos após o instante efetivo da finalização, inclusive. | `201`, `avaliacao_ong_id`, `evento_id`, `pessoa_id`, `nota`. `409` por prazo, duplicidade, estado ou elegibilidade. Texto preenchido em `comentario`, `texto` ou `justificativa` recebe `422`. | `AvaliacaoController::ong`, `AvaliacaoService::registrarOng` · avaliação facultativa da ONG |
| Consultar minha avaliação da ONG · RN022/D01 | `GET /api/v1/eventos/{id}/avaliacao-ong` | Bearer `pessoa`, jornada pessoal própria apta a operar. Nenhum ID de Pessoa é aceito como parâmetro. | `200`, mesmo objeto do POST, inclusive depois do prazo. `404` se a Pessoa não registrou uma avaliação para esse Evento. | `AvaliacaoController::consultarOng`, `AvaliacaoService::consultarOng` · avaliação facultativa da ONG |
| Finalizar Agenda · RN023/RN025/D03 | `PATCH /api/v1/agendas/{id}/finalizar` | Responsável operacional vigente, ONG aprovada quando aplicável. Sem body. Evento/Agenda ativos, horário da Agenda encerrado e presenças/ausências resolvidas. Agenda sem inscritos pode finalizar. | `200`, objeto Agenda com `status_ativo: "finalizado"`, `agenda_id`, `evento_id`, `data_inicio`, `data_fim`, `vagas_agenda` e campos persistidos do model. `409` por estado, horário ou participação pendente. A transação consolida XP. | `AgendaController::finalizar`, `EventoPolicy::operate`, `XpService::concederAgenda` · operação da Agenda |
| Finalizar Evento · RN024/D02/D05 | `POST /api/v1/eventos/{id}/finalizar` | `EventoPolicy::manage` sob lock. ONG titular ativa, organizador designado autorizado com vínculo vigente ou proprietário independente aprovado. Sem body. Evento ativo, pelo menos uma Agenda, todas terminais e notas obrigatórias concluídas. | `200`, `EventoResource` com `status_evento: "finalizado"`. `409` por estado ou pendências. O código persiste `finalizado_em` e autor, mas `EventoResource` não publica esses campos. | `EventoController::finalizar`, `EventoPolicy::manage` · operação do Evento |

As operações acima estão implementadas no backend do checkout. A matriz não declara homologação conjunta das telas nem introduz novos consumidores. A declaração `declarou_estudante` entra no `POST /api/v1/agendas/{id}/inscricoes` ou no alias `/inscrever`, no domínio de candidatura. Decisão de monitoria pendente não impede o fechamento operacional da Agenda. A emissão estudantil exige todas as monitorias pertinentes validadas na hora de emitir.

## Antecedentes e padrinhos

Base: `/api/v1`. Todas as rotas exigem Bearer token Sanctum. As rotas de Pessoa exigem habilidade `pessoa`; as administrativas exigem conta `administrador` com permissão indicada ou Admin Master. Os exemplos abaixo mostram apenas o campo `data` de respostas bem-sucedidas; a API mantém o envelope padrão (`success`, `message`, `data`). Erros seguem o contrato existente: 401 sem autenticação, 403 sem permissão, 404 para recurso alheio, 409 para conflito de estado e 422 para payload inválido.

### Antecedentes criminais

| Método | URI | Acesso | Uso |
| --- | --- | --- | --- |
| GET | `/pessoas/me/antecedentes` | Própria Pessoa | Última versão aprovada, validade real, renovação ativa e necessidade de renovar. |
| POST | `/pessoas/me/documentos/antecedentes_criminais` | Própria Pessoa | Upload privado; multipart com `arquivo` PDF/JPEG/PNG até 10 MiB. Rota documental já existente. |
| GET | `/documentos/{documento}/download` | Titular ou admin autorizado | Download autorizado; rota documental já existente. |
| GET | `/admin/antecedentes/renovacoes?per_page=20` | `usuarios.validar`/Master | Fila paginada de renovação pendente de Pessoa já aprovada. |
| PATCH | `/admin/documentos/{documento}/status` | `usuarios.validar`/Master | Análise manual; `{"status":"aprovado"}` ou `{"status":"rejeitado","motivo":"..."}`. Rota documental já existente. |

Exemplo de situação própria:

```json
{"status_validacao":"aprovado","ultima_aprovacao":{"documento_pessoa_id":12,"status":"expirado","validado_em":"2025-10-13T12:00:00.000000Z","valido_ate":"2026-10-13T12:00:00.000000Z","vigente":false},"renovacao":{"documento_pessoa_id":13,"status":"pendente","enviado_em":"2026-10-13T12:01:00.000000Z"},"renovacao_necessaria":true}
```

`expirado` é estado derivado da última aprovação, não decisão criminal nem novo estado global. O vencimento não bloqueia candidatura nem remove `status_validacao=aprovado`. A nova versão pendente não apaga a decisão anterior. Um documento reprovado permanece no histórico. Arquivo, path privado, número de documento e URL nunca entram nessa resposta, fila ou notificação. A política definitiva de retenção/LGPD fica para o próximo bloco.

`antecedentes:alertar-renovacao` procura versões aprovadas vencidas, envia uma notificação por versão e grava `alerta_renovacao_em` para idempotência. A tarefa foi agendada diariamente em `routes/console.php`; no Railway será necessário ativar a execução do scheduler Laravel e armazenamento privado persistente antes da implantação.

### Padrinhos

| Método | URI | Acesso | Request / resultado |
| --- | --- | --- | --- |
| GET | `/padrinhos/elegiveis?per_page=20` | Voluntário aprovado | Lista paginada: `pessoa_id`, nome, cidade, UF. |
| GET | `/padrinhos/me` | Pessoa | Solicitações e vínculos próprios paginados. |
| GET | `/padrinhos/recebidas?per_page=20` | Pessoa | Solicitações pendentes endereçadas ao padrinho. |
| POST | `/padrinhos/solicitacoes` | Afilhado | `{"padrinho_id":123}`; 201 com ID/status. |
| POST | `/padrinhos/solicitacoes/{pedido}/aceitar` | Padrinho destinatário | Aceita atomicamente e cria vínculo; retry do aceite retorna o mesmo vínculo. |
| POST | `/padrinhos/solicitacoes/{pedido}/recusar` | Padrinho destinatário | Preserva pedido como recusado. |
| POST | `/padrinhos/solicitacoes/{pedido}/cancelar` | Afilhado | Cancela apenas pedido pendente. |
| GET | `/padrinhos/vinculos/{vinculo}` | Participantes | Status, datas e progresso, sem documentos. |
| POST | `/padrinhos/vinculos/{vinculo}/encerrar` | Participantes | `{"motivo":"..."}` obrigatório; encerra sem conclusão. |
| POST | `/padrinhos/vinculos/{vinculo}/solicitar-conclusao` | Afilhado | 201 após seis meses completos e cinco Agendas confirmadas ocorridas durante o vínculo. |
| GET | `/admin/padrinhos/conclusoes?per_page=20` | `padrinhos.validar_conclusao`/Master | Fila paginada de pedidos pendentes. |
| POST | `/admin/padrinhos/conclusoes/{pedido}/aprovar` | Mesmo admin | Revalida e conclui vínculo. |
| POST | `/admin/padrinhos/conclusoes/{pedido}/reprovar` | Mesmo admin | `{"motivo":"..."}` opcional; mantém vínculo ativo. |

Exemplo de vínculo: `{"acompanhamento_id":9,"padrinho_id":123,"apadrinhado_id":456,"status":"ativo","aceito_em":"2026-10-13T12:00:00.000000Z","encerrado_em":null,"motivo_encerramento":null,"concluido_em":null}`. O detalhe soma `progresso` com data de seis meses e total de participações no período.

Afilhado precisa ser voluntário aprovado, ter menos de cinco participações acumuladas na solicitação, nenhum pedido pendente/vínculo ativo e não ser padrinho ativo. Padrinho precisa ser voluntário aprovado há 60 dias (`aprovado_em`), ter dez participações confirmadas, média de avaliação de voluntário >=4,5, nenhuma ausência penalizável e até uma desistência tardia penalizável nos 90 dias, no máximo dois afilhados ativos, sem vínculo ativo como afilhado e sem bloqueio vigente. São contadas Agendas finalizadas distintas de Eventos não cancelados. A elegibilidade é reavaliada sob lock no aceite; depois dele, sua perda não encerra o vínculo. Solicitações pendentes não ocupam vaga. As constraints MySQL de colunas geradas impedem dois pedidos pendentes ou dois vínculos ativos para o mesmo afilhado, mantendo histórico ilimitado.

Não há acesso do padrinho a documentos, dados pessoais privados, funções de ONG/organizador/admin, nem XP, penalidade, chat ou conclusão automática.

## Uploads de imagens

Fotos de Pessoa, logos de ONG e banners de Evento são arquivos gerenciados pelo Laravel; autenticação e metadados permanecem no MySQL. O Railway Storage Bucket S3 deve permanecer privado. Documentos pessoais usam outro disco e nunca passam pelos endpoints abaixo.

| Recurso | Upload/substituição | Remoção | Leitura pública |
| --- | --- | --- | --- |
| Pessoa | `POST /api/v1/pessoas/{id}/imagem` | `DELETE /api/v1/pessoas/{id}/imagem` | `GET /api/v1/pessoas/{id}/imagem` |
| ONG | `POST /api/v1/ongs/{id}/imagem` | `DELETE /api/v1/ongs/{id}/imagem` | `GET /api/v1/ongs/{id}/imagem` |
| Evento | `POST /api/v1/eventos/{id}/imagem` | `DELETE /api/v1/eventos/{id}/imagem` | `GET /api/v1/eventos/{id}/imagem` |

Upload aceita `multipart/form-data`, campo `imagem`, JPEG/JPG, PNG ou WebP de até 5 MiB (5.242.880 bytes). O servidor valida extensão, MIME detectado, imagem decodificável, fechamento do formato, no máximo 8000 px por lado e 25 megapixels. Antes de gravar, JPEG é reencodificado com GD após aplicar a orientação EXIF; PNG/APNG e WebP têm chunks de metadados removidos, preservando dados de imagem e animação. EXIF/GPS/XMP/texto do arquivo enviado não são gravados. A reencodificação JPEG pode alterar ligeiramente qualidade; a remoção de perfis de cor PNG/WebP pode alterar reprodução de cores. Links legados externos não passam por sanitização. Não há recorte nem thumbnail. Cabe configurar PHP/web server para admitir payload de pelo menos 5 MiB (`upload_max_filesize`, `post_max_size` e limite do proxy); rejeição antes do Laravel pode resultar em 413.

Upload e DELETE exigem Bearer token Sanctum. Pessoa só altera a própria foto; ONG só altera o próprio logo; banner usa a policy `EventoPolicy::update` (ONG proprietária, dono independente ou organizador vinculado responsável operacional), com evento `cancelado` ou `finalizado` bloqueado. Admin e registros de permissão não concedem esse acesso. 401 indica falta de autenticação, 403 falta de autorização, 404 recurso inexistente/não publicável, 409 evento terminal, 422 arquivo inválido ou ausente. O GET da Pessoa só é público para voluntário ou organizador aprovado (estes aparecem em eventos); o GET do Evento só para evento ativo.

O retorno de upload (`201` inicial, `200` substituição) e remoção (`200`) segue o envelope padrão `success`, `message`, `data`:

```json
{"success":true,"message":"Imagem salva.","data":{"url":"https://host/api/v1/ongs/1/imagem?v=abc123def456","mime_type":"image/png","size_bytes":12345}}
```

A URL também aparece nos campos legados `pfp_pessoa_link`, `pfp_ong_link` e `imagem_evento_link` dos resources. O parâmetro `v` muda a cada substituição para invalidar caches, sem divulgar a chave interna. Antes do primeiro upload, esses campos continuam exibindo o link legado externo. Ao substituir, a referência legada é limpa do banco, mas seu destino externo nunca é buscado nem excluído. DELETE repetido devolve `url: null` e não remove objetos externos.

```bash
curl -X POST 'https://host/api/v1/ongs/1/imagem' -H 'Authorization: Bearer TOKEN' -F 'imagem=@logo.png;type=image/png'
curl -X DELETE 'https://host/api/v1/ongs/1/imagem' -H 'Authorization: Bearer TOKEN'
curl -L 'https://host/api/v1/ongs/1/imagem' -o logo.png
```

```js
const body = new FormData();
body.append('imagem', file);
const response = await fetch('/api/v1/pessoas/1/imagem', {
  method: 'POST', headers: { Authorization: `Bearer ${token}` }, body
});
const { data } = await response.json();
imageElement.src = data.url;
```

Não defina `Content-Type` manualmente no `fetch` com `FormData`: o navegador inclui o boundary. A leitura pública retorna bytes com MIME, `nosniff` e cache de 5 minutos. Isso consome banda e CPU do Railway; use cache/CDN externo apenas após revisar privacidade e invalidação. Documentos privados continuam com `no-store` e jamais são servidos aqui.

Configure `IMAGE_STORAGE_DISK=image_local` em desenvolvimento/testes (diretório privado `storage/app/public-images`) ou `railway_images` no Railway, após configurar as variáveis S3 conforme [guia do bucket](deploy.md). O disk S3 usa a raiz `images/` no mesmo bucket privado; documentos usam `railway_private`, raiz `private/`. Não enviar credenciais ao frontend nem ao repositório. Referências antigas `firebase_images` não são alteradas automaticamente; sem bytes migrados, o GET retorna indisponibilidade controlada.

Cada substituição grava em chave aleatória nova sob `pessoas/`, `ongs/` ou `eventos/`, atualiza o MySQL sob lock e agenda exclusão do objeto anterior após commit. Falhas de exclusão ficam em `pending_image_deletions`; o comando manual `php artisan imagens:reconciliar --limit=100` **não está agendado** enquanto a política operacional de limpeza não for aprovada. A reconciliação verifica todas as referências atuais antes de apagar. Em falha de banco após upload, tenta remover o novo objeto e, se não conseguir, registra a pendência. MySQL e S3 não possuem transação distribuída: uma falha extrema entre gravação remota e registro da pendência pode exigir inspeção operacional do prefixo de imagens. Não há teste com dois processos paralelos; o lock transacional de linha cobre concorrência no MySQL. Configure PHP com GD e EXIF, e memória suficiente: o pré-cálculo estima até cerca de 16 bytes por pixel mais buffers; o limite total de 25 MP pode exigir cerca de 450 MiB livres por request. Abaixo disso, uploads grandes retornam erro 503 controlado, sem gravação.
