# Bloco 10 — Homologação funcional em navegador

29 de novembro de 2026 · `integracao/ajudae-v1` · candidato funcional `b106c192717b32b181cb9bf1870947ef339b8254`.

**GO para preparar a Fase 7.5.** A jornada prioritária foi concluída no mesmo Evento, com verificações no DOM, no HTTP e no MySQL. Os 26 cenários distintos executados chegaram a resultado aprovado. A Fase 7.5 desta rodada fica limitada à inspeção e ao plano. A consolidação depende da revisão da higienização e da confirmação de contenção do P0 externo. O incidente histórico permanece aberto.

## Ambiente e rastreabilidade

| Superfície | Configuração verificada |
| --- | --- |
| Navegador | Edge `158.0.4370.45` via Playwright, contextos independentes por ator, locale `pt-BR` e tráfego restrito ao loopback. Ações executadas em controles reais. Requisições diretas locais foram usadas para confirmar respostas de autorização e o contrato de remoção de notificações. |
| HTTP | Laravel integrado em `127.0.0.1:8820`, PHP `8.4.28`, PID `9152`, `AJUDAE_WEB_AUTH=true`, `AJUDAE_DEMO=false`. Sessões em arquivo, chave e armazenamento exclusivos, fila síncrona e e-mail em memória. |
| MySQL do navegador | MySQL `8.4.3`, `127.0.0.1:33451`, PID `19096`, UUID `ef2c331f-ec5a-11f1-b07a-5ccd5b4273cb`, schema `ajudae_b10_browser`, usuário `qa_b10_browser@127.0.0.1`. O cliente e o PDO confirmaram o datadir `qa-fase-7/web/data`, o schema e duas conexões distintas antes das migrations e da carga sintética. |
| MySQL das suítes | MySQL `8.4.3`, `127.0.0.1:33452`, PID `17616`, UUID `8af5aa33-ec5d-11f1-b76e-5ccd5b4273cb`, schema `ajudae_b10_browser_suite`, usuário `qa_b10_browser_suite@127.0.0.1`, datadir `qa-fase-7-regressao/web/data`. Identidade confirmada pelo cliente e pelo PDO antes das suítes. |
| Ativos | Manifesto Vite do checkout de integração, sem `public/hot` e com SHA-256 `77c47a69e0309722c31a15b4b79b86e945d8fa93e49187ddf3f112bafb28aadc` antes e depois do build. |

Observações de navegador e SQL, imagens, dados sintéticos e verificadores foram preservados nos diretórios locais de QA. O ZIP contém os relatórios sanitizados. O estado final dos processos está registrado em [Resultados dos testes](RESULTADOS_TESTES.md).

## Resultados por jornada

| Frente | Percurso efetivamente executado | Evidência local |
| --- | --- | --- |
| ID-01 a ID-03 · Pessoa | Cadastro pelo assistente, bloqueio de menoridade no campo, duplicidade 422, criação 201 sem login automático, entrada como pendente, dois PDFs privados, revisão e aprovação administrativa. | Conta pendente gravada antes da aprovação. Dois documentos persistidos, estado final aprovado e candidatura de Pessoa pendente negada com 403. |
| ID-02 · Sessão | Entrar, sair, trocar senha, revogar a segunda sessão, envelhecer a atividade de uma sessão sintética e visitar rota protegida. | `POST /logout` 302. Segunda sessão revogada com 401. Expiração aos 30 minutos comprovada com redirecionamento e 401. CSRF 419 com sessão sintética e requisição sem token nem metadado de origem aceito. |
| PF-01 e PF-02 · Perfil | Reconsulta dos perfis Pessoa/ONG, campos preenchidos e de identidade protegidos, edição, limpeza de complemento, upload e remoção de foto, preferências. | Campos reapareceram após recarga e os valores bateram com o banco. SQL confirmou complemento `NULL` e remoção da imagem. Habilidades, causas e recursos persistiram. Marcação no texto do recurso apareceu literalmente. Edição de terceiro 403. |
| ID-03 · Apadrinhamento | Aba privada de apadrinhamento, emissão e revogação de código para padrinho elegível. | Respostas autenticadas e controle de compartilhamento atualizado. O aceite, o limite simultâneo e a conclusão têm cobertura anterior. |
| ID-04 e CP-01 · ONG e organizador | Cadastro multipart, PDF do responsável, bloqueio operacional enquanto pendente e aprovação. Solicitação e promoção humanas, acesso independente, convite, aceite, designação, remoção da responsabilidade e encerramento do vínculo. | PDF conferido por SHA-256. Vínculo sem designação não concede escopo. Organização preservou propriedade. Encerramento com responsabilidade ativa devolveu 409. Após o encerramento, acesso ao Evento devolveu 403. |
| EV-01 a EV-04 · Evento | Criação multipart com banner e duas Agendas, detalhe 404 enquanto pendente, moderação, aprovação, feed e detalhe público. | Banco mostrou duas Agendas de capacidade total três e vagas informativas do Evento iguais a um. Binário da capa retornou 200 após publicação. |
| RN014 a RN017 · Candidatura e seleção | Wizard com e sem carta, seleção humana pelo gestor, exibição privada da carta autorizada e consulta do histórico pelo titular. | Duas candidaturas persistidas. A segunda aprovação e a candidatura direta para Agenda cheia retornaram 409. Uma única aprovação ocupou a última vaga. O controle da Agenda lotada ficou desabilitado. |
| PA-01, PA-03 e PF-03 · Fechamento | No mesmo Evento criado no navegador, as duas Agendas sintéticas foram deslocadas para o passado depois da seleção. Registro de presença, encerramento com monitoria pendente, regularização justificada, fechamento da Agenda vazia, avaliação, encerramento do Evento, histórico e ranking. | Uma concessão de 100 XP na Agenda elegível. Estado finalizado e participação consultada na UI. O ranking foi aberto e retornou 200. A movimentação temporal ficou restrita às duas Agendas de QA. |
| RN029 · Certificado | No mesmo Evento, emissão pelo titular, reemissão, download, verificação pública e tentativa de acesso como terceiro. | Um certificado lógico de 60 minutos, bytes PDF válidos, download privado de terceiro com 403 e projeção pública com cinco campos. |
| RN006 e PA-02 · Administração | Master, analista sem permissões adicionais e conta sem capacidade. QA-R01 com fila, download, decisão e log. QA-R02 antes e depois de assumir, outro analista, expiração e titular. | Documento sintético conferido por SHA-256. Autor do download e aprovador persistidos. QA-R02 exibiu orientação sem link, negou acesso direto e preservou acesso do titular. A projeção de revisão omitiu o caminho privado. |
| CP-02 a CP-04 · Notificações e LGPD | Pessoa e ONG com o mesmo ID numérico, leitura, marcação persistente, remoção via rota Web, solicitação LGPD, atribuição, conclusão, releitura e exclusão reversível. | Terceiro recebeu 404 na notificação e analista apenas de leitura recebeu 403 na decisão LGPD. Resposta visível ao titular. Pedido de exclusão revogou sessão e o cancelamento limpou os marcadores persistidos. |

## QA de Eventos e usabilidade

- QA-01 confirmou que perder a resposta após o primeiro 201 e reenviar produz o mesmo Evento, duas Agendas e uma intenção.
- QA-02 conferiu a capa gerenciada no detalhe publicado. Os casos de URL legada e imagem inválida continuam referenciados na regressão anterior.
- QA-03 confirmou que compatibilidade e confiabilidade têm apresentação distinta na lista de candidatos. A variação de todas as faixas permanece na suíte de domínio e no QA anterior.
- QA-04 abriu Agenda com segundos, confirmou zero PATCH ao salvar sem mudanças e enviou somente `vagas_agenda` ao ajustar o campo. A consulta posterior preservou os dois instantes.
- QA-05 simulou armazenamento indisponível por quota e perda de resposta. O editor reaberto recuperou a intenção pela sessão Laravel e o segundo 201 devolveu o mesmo ID. O banco permaneceu com um Evento e duas Agendas.
- QA-06 verificou o estado desabilitado de Agenda cheia e de visitante, preservação da disponibilidade pública sob 503 da consulta pessoal, abertura por Enter, estado de nova tentativa e proteção no backend contra duplicidade.
- Responsividade medida em 11 telas, com 33 combinações de rota e largura em 360, 768 e 1280 px. O documento permaneceu na largura da viewport nos recortes medidos. Nove capturas locais cobrem perfis e detalhe público. Duas foram verificadas visualmente nesta execução. A moderação confirmou Escape e retorno de foco.

## Documentação acadêmica

Foram encontradas várias cópias locais diferentes. A comparação usou a cópia `TCC AJUDAÊ (3).pdf`, com 106 páginas e SHA-256 `bf09e5467e7782e76c118390178cb6cfbc304650b16970fb99825168626f2677`. Ela era a mais recente dentre as cópias nominais numeradas consultadas. Sua condição de versão oficial final continua por confirmar.

- DER e MER conferidos nas Figuras 2 e 4, páginas impressas 17 e 19. O vínculo entre Pessoa e Agenda por Inscrição preserva a cardinalidade N:N. Cada Agenda referencia seu Evento e tem capacidade própria. O dicionário, a tabela 25 e o schema de QA concordam sobre a associação Pessoa–Evento do certificado, o identificador e a duração em minutos.
- Os capítulos de regras e arquitetura descrevem cadastro, validação, publicação, seleção, presença, XP, certificado, Laravel/MySQL e responsabilidades de backend. A jornada verificou as rotas Web Blade e JSON usando autorização e integridade no servidor. A fronteira Web/API e o papel das rotas de sessão merecem conferência na versão final.
- O schema aplicado tem 31 migrations, 48 tabelas incluindo `migrations` e 62 chaves estrangeiras. A tabela `evento_criacao_idempotencia` aparece no candidato e ficou ausente da busca no apêndice SQL extraído da cópia consultada. Conferir esse acréscimo técnico na edição oficial do dicionário e do esquema.
- A RN024 da cópia cita lembretes para pendências de encerramento. CP-03 já registra o gatilho de Evento abandonado como pendência de produto. S3, retenção e anonimização definitiva continuam com validação externa pendente.

## Parecer e limites

Jornadas prioritárias aprovadas no recorte descrito. O recorte local de apadrinhamento cobre código e estado da UI, enquanto casos raros de reprovação, ausência, cancelamento, avaliação facultativa da ONG e reteste concorrente permanecem ancorados nas suítes e relatórios anteriores. A validação de navegador foi executada em um motor Chromium e com arquivos sintéticos. As decisões D06–D10 e as dependências externas permanecem na [matriz RN](MATRIZ_RN001_RN034.md) e em [Pendências](PENDENCIAS_V1.md).

O checkout isolado estava limpo no início. O delta da Fase 7 contém somente documentação. O SHA de entrega e o estado final do worktree constam no manifesto do ZIP. A fase seguinte começa pelo inventário e termina na proposta de aprovação.
