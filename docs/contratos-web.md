# Contratos Web

## F1 — Identidade, cadastro e documentos

| Operação e tela | Método e URI | Acesso e entrada | Resposta e implementação |
| --- | --- | --- | --- |
| Cadastro Pessoa | `POST /cadastro` | Visitante, JSON. Obrigatórios `nm_pessoa` até 64, `genero_pessoa`, `cpf_pessoa`, `dt_nasc` de maior de idade, `rg_pessoa`, `email_pessoa`, `tele_pessoa`, `cep_pessoa`, `logradouro_pessoa`, `cidade_pessoa`, `bairro_pessoa`, `uf_pessoa`, `login_pessoa`, `senha_pessoa`, `senha_pessoa_confirmation`, `aceitou_termos`. Opcionais `compl_pessoa`, `codigo_padrinho` hexadecimal de 64 caracteres. | `201`, `data:null`. Conta pendente e aceite em `PessoaRegistrationService` (RN001–RN005). A documentação é enviada depois, pelo titular autenticado. |
| Cadastro ONG | `POST /cadastro/ong` | Visitante, multipart com `Accept: application/json`. Campos na seção abaixo. | `201`, `data.ong` é `OngPrivateResource`, status `aguardando aprovação`. `OngRegistrationService`, RN009/RN032/RN034. API correspondente usa o mesmo arquivo e continua retornando Bearer. |
| Login e saída | `POST /login`, `POST /logout` | Login usa `tipo_login: pessoa\|ong`, `login` e `senha`. Logout usa a sessão atual. Ambos recebem `_token`. | `302`, destino escolhido pela identidade, ou fluxo de erro da página. `SessionAccountController`, `AccountCredentials`. Formulário de login recusa excesso com `429`. |
| Minha conta | `GET /conta`, `POST /conta/senha` | Conta. Mudança recebe `senha_atual`, `senha`, `senha_confirmation`. | HTML ou `302 /login` após trocar senha, com revogação de tokens e sessões pela versão. `AccountCredentials`. |
| Recuperação de senha | Sem rota | O sistema não tem fluxo de recuperação para as identidades Pessoa/ONG nem canal confirmado de entrega e verificação de titular. | **BLOQUEADO** para a integração de “Esqueceu a senha?”. O broker padrão em `config/auth.php` não é um contrato dessas duas contas. |
| Minha validação | `GET /conta/pessoa/validacao`, `POST /conta/pessoa/validacao/reenviar` | Jornada, sem body. Reenvio depende do estado, prazo e documentos. | `PessoaPrivateResource` com `documentos`, status e informações da análise. `PessoaValidationService` (RN002–RN004). |
| Renovação de antecedentes | `GET /conta/pessoa/antecedentes` | Jornada. | Projeção privada de renovação, validade e documento atual em `AntecedentesService`. |
| Enviar documento de Pessoa | `POST /conta/pessoa/documentos/{tipo}` | Jornada. Multipart `arquivo` PDF/JPG/PNG até 10 MiB. `tipo`: `documento_identidade`, `antecedentes_criminais` ou `cnh`. | `201`, `DocumentoPessoaResource` com id, tipo, status, MIME, tamanho e datas. `DocumentoStorage`, RN003/RN032. |
| Baixar documento de Pessoa | `GET /conta/documentos/{documento}/download` | Titular, administrador com análise cadastral vigente atribuída a ele ou operador de renovação com `usuarios.validar`. Na renovação, apenas antecedentes ativos e pendentes de voluntário aprovado sem exclusão pendente e arquivo dentro da retenção. | Arquivo privado com `Content-Disposition: attachment` e `no-store`. `404` se indisponível, `503` se storage indisponível. |
| Baixar identidade do responsável ONG | `GET /conta/ong/{ong}/documento-identidade` | ONG titular ou Pessoa administradora com `ongs.validar`. | Arquivo privado e download administrativo auditado. `404` sem arquivo gerenciado, após prazo de acesso ou por referência inválida. `503` em falha de storage. |
| Código de padrinho | `GET`, `POST`, `DELETE /conta/pessoa/padrinhos/codigo` | Jornada de voluntário, elegibilidade no `PadrinhoService`. Sem body. | Leitura/emissão `data.codigo`, `data.emitido_em`. Revogação `data:null`. |
| Indicação, pedido e aceites | `POST /conta/pessoa/padrinhos/indicacao`, `GET /conta/pessoa/padrinhos/elegiveis`, `POST /conta/pessoa/padrinhos/solicitacoes`, `POST /conta/pessoa/padrinhos/solicitacoes/{pedido}/aceitar`, `/recusar` ou `/cancelar` | Voluntário autorizado conforme RN004/RN005. `codigo_padrinho` hexadecimal de 64, `per_page` opcional ou `padrinho_id` existente na criação, conforme a rota. Decisões sem body. | `201` na solicitação. Pedido com ids, status e datas, ou lista de elegíveis paginada. `PadrinhoService`. |
| Histórico e conclusão de apadrinhamento | `GET /conta/pessoa/padrinhos/me`, `GET /conta/pessoa/padrinhos/recebidas`, `GET /conta/pessoa/padrinhos/vinculos/{vinculo}`, `POST /conta/pessoa/padrinhos/vinculos/{vinculo}/solicitar-conclusao` ou `/encerrar` | Voluntário e partes autorizadas. `per_page` opcional nas recebidas. Encerramento: `motivo` obrigatório até 2.000. | Listas paginadas, detalhe com `progresso`, `201` com protocolo de conclusão ou vínculo encerrado. `PadrinhoService`. |

### Multipart de cadastro ONG

- Instituição: `nome_fantasia` até 100, `cnpj_ong` válido e único, `descricao_ong` até 256, `email_ong` válido e único até 100, `tel_ong` com 10–15 dígitos. `site_url_ong` HTTP(S) e `pfp_ong_link` são opcionais, até 255.
- Endereço: `cep_ong` com oito dígitos, `logradouro_ong`, `bairro_ong` e `cidade_ong` até 100, `uf_ong` com dois caracteres.
- Responsável: `nome_responsavel_ong`, `cpf_responsavel_ong` válido, `email_responsavel_ong`, `tel_responsavel_ong` com 10–15 dígitos e arquivo `documento_identidade` PDF/JPEG/PNG até 10 MiB. O documento de identidade é o item obrigatório comprovado pelo wizard e pelo contrato existente. O campo legado `rg_responsavel_ong_link` é recusado. O CNPJ e CPF aceitam a pontuação convencional.
- Acesso: `login_ong` único até 64, `senha_ong` de pelo menos oito caracteres e até 72 bytes, `senha_ong_confirmation`, `aceitou_termos` com valor aceito pelo Laravel. Nenhum estado enviado pelo cliente atribui aprovação.

No sucesso, `data.ong` inclui o identificador e estado, dados institucionais e do responsável necessários ao titular, sem senha, CPF ou referência física. Exemplo de núcleo da resposta `201`:

```json
{"success":true,"message":"ONG cadastrada com sucesso.","data":{"ong":{"ong_id":12,"nome_fantasia":"Instituição sintética","status_ong":"aguardando aprovação"}}}
```

Uploads usam `local` privado ou `railway_private`, guardam disco, chave interna, MIME, tamanho e SHA-256. A conta e o aceite são revertidos se a gravação falhar. O objeto é compensado em falha após upload. A primeira aprovação ou reprovação agenda o fim do acesso em 30 dias corridos. O expurgo físico institucional ainda requer autorização explícita e homologação. Referências legadas ficam sem download quando falta metadado do armazenamento gerenciado. Para homologar o limite da aplicação, confira `upload_max_filesize` e `post_max_size` no runtime e o limite total do proxy.

## F2 — Eventos, Agendas e candidaturas

[Gestão de Eventos e Agendas, contrato multipart, estados e D02](#gestão-de-eventos-e-agendas). [Seleção de candidatos e autorização](#participação-e-seleção).

| Operação e tela | Método e URI | Acesso e entrada | Resposta e implementação |
| --- | --- | --- | --- |
| Feed e detalhe | `GET /feed`, `GET /eventos/{id}` | Público, apenas Evento publicado no detalhe público. Filtros do feed no GET. | HTML com projeção pública de `PublicEventPagesController`. O detalhe inclui os horários e a disponibilidade agregada por Agenda, inclusive os estados de lotação, indisponibilidade e prazo encerrado. RN011–RN016. |
| Escolher Agenda | `GET /candidatura/{evento}/agendas` | Voluntário aprovado, Evento público. | `data` lista com Agenda, janela, vagas e impedimentos pessoais ou gerais, `CandidaturaService`. A tela de candidatura e o detalhe para elegíveis podem consultar essa projeção. |
| Enviar candidatura | `POST /candidatura/{evento}/enviar` | Voluntário aprovado. `agenda_id` positivo, `declarou_estudante` booleano opcional e `carta_apresentacao` opcional até 2.000 caracteres. | `201`, `InscricaoResource`. `409` se inelegível, duplicada, vencida ou lotada. RN014–RN017. |
| Minhas candidaturas e desistência | `GET /minhas-candidaturas/dados`, `DELETE /minhas-candidaturas/{inscricao}` | Titular voluntário. `page` na lista, sem body na desistência. | Paginação simples com `evento`, `inicio`, `status`, `carta`, `desistir_url`. Desistência `data:null`, preserva histórico, RN017/RN018. |

## F3 — Administração, organizadores e ONG

| Operação e tela | Método e URI | Acesso e entrada | Resposta e implementação |
| --- | --- | --- | --- |
| Fila de Pessoas | `GET /admin/validacoes-pessoa/dados`, `GET /admin/validacoes-pessoa/{pessoa}` | `usuarios.validar`, filtros `status` e `per_page` na lista. | Lista ou `PessoaAdminResource` com status, documentos e histórico no detalhe. No detalhe Web, `download_url` depende da autorização vigente e `download_requires_assignment` indica a necessidade de posse da análise. RN002/RN006. |
| Revisar renovação de antecedentes | `GET /admin/antecedentes/renovacoes`, download pela URL autorizada e `PATCH /admin/documentos/{documento}/status` | `usuarios.validar`. O download da renovação segue a autorização por documento, sem assumir o cadastro aprovado. | Fila com `download_url` quando disponível. O download registra `documento.download`. A decisão persiste estado, operador e data e retira o item da fila de pendentes. RN003/RN032/RN034. |
| Decidir Pessoa | `POST /admin/validacoes-pessoa/{pessoa}/assumir`, `/solicitar-correcao`, `/exigir-padrinho`, `/aprovar`, `/reprovar`, `/reprovar-definitivamente` | `usuarios.validar` e, na definitiva, Master. `motivo` obrigatório até 2.000 em correção, exigência de padrinho e reprovações. | `PessoaAdminResource`, `PessoaValidationService` com validações de estado e documentos. |
| Decidir documento Pessoa | `PATCH /admin/documentos/{documento}/status` | `usuarios.validar`, `status=aprovado\|rejeitado`, `motivo` obrigatório na rejeição. | `DocumentoPessoaResource`, `PessoaValidationService`. |
| Fila e decisão ONG | `GET /admin/validacoes-ong/dados`, `PATCH /admin/validacoes-ong/{ong}/status` | `ongs.validar`, `per_page` na lista. A decisão recebe apenas `status_ong` (`ativo`, `aguardando aprovação` ou `reprovado`). | Lista de pendentes ou ONG atualizada, com metadados e link Web autorizado se disponível. `OngValidationService`, RN009/RN034. |
| Fila e decisão Evento | `GET /admin/fila-eventos/dados`, `PATCH /admin/fila-eventos/{evento}/decisao` | `eventos.aprovar`, `q` opcional até 100. `status_evento=ativo\|reprovado`, `motivo` obrigatório na reprovação. | Paginação simples com título, descrição, local, modalidade, Agenda e `decisao_url`, ou `data.status_evento` na decisão. `EventoModerationService`, RN011/RN012. |
| Solicitar promoção | `GET`, `POST /conta/pessoa/solicitacao-organizador` | Jornada. POST por voluntário elegível, com `justificativa` obrigatória até 2.000. | Pedido mais recente ou `null`, POST `201`, `OrganizadorService`, RN007. |
| Fila e decisão de promoção | `GET /admin/solicitacoes-organizador/dados`, `GET /admin/solicitacoes-organizador/{solicitacao}`, `POST /admin/solicitacoes-organizador/{solicitacao}/iniciar-analise`, `/aprovar` ou `/reprovar` | `organizadores.validar`, `status` e `per_page` na lista, `motivo` obrigatório até 2.000 na reprovação. | Pedido e estado, lista paginada, `OrganizadorService`. |
| Vínculos | `GET /conta/vinculos-organizador/dados`, `POST /conta/vinculos-organizador/convites`, `POST /conta/vinculos-organizador/{vinculo}/resposta`, `DELETE /conta/vinculos-organizador/{vinculo}` | ONG ativa convida com `identificador` (e-mail ou login, até 128). Organizador elegível responde com `aceitar` booleano. Partes autorizadas encerram. | Paginação simples com `id`, `nome`, `status`, ações e `pessoa_id` na ONG para vínculo ativo. Convite `202` com resposta uniforme. Demais escritas `data:null`. `OrganizadorService`, RN008. |
| Designar responsável | `PATCH /conta/ong/eventos/{evento}/responsavel` | ONG proprietária ativa. `pessoa_id` de organizador vinculado ativo ou `null` explícito. | Evento atualizado. Conflito em Evento iniciado, terminal ou vínculo inválido. `OrganizadorService`, RN008/RN010/RN012. |
| Conclusão de padrinho | `GET /admin/padrinhos/conclusoes/dados`, `POST /admin/padrinhos/conclusoes/{pedido}/aprovar` ou `/reprovar` | `padrinhos.validar_conclusao`. Reprovação Web exige `motivo` textual até 2.000 caracteres. | Lista paginada, decisão com ID e status. Retorna 422 sem motivo na reprovação Web e 409 se o pedido já foi decidido. A decisão e o log `padrinho.conclusao_decidida` são gravados juntos, com ator, transição e motivo, quando fornecido. O contrato de fila pendente e o Bearer legado foram preservados. `PadrinhoService`, RN005/RN034. |

A validação em `/admin/candidatos` é a jornada de `usuarios.validar`. A moderação de contas em `/admin/usuarios` tem a capacidade `usuarios.moderar` e depende de um contrato de diretório próprio. A exigência de motivo de rejeição do Evento está na rota de moderação de Eventos. Na reprovação de apadrinhamento, o endpoint Bearer legado continua aceitando motivo opcional.

## F4 — Participação e encerramento

[Matriz por ator, contrato por rota, D01/D04/D05 e exemplos](#participação-e-seleção).

## F5 — Perfis, preferências e gamificação

| Operação e tela | Método e URI | Acesso e entrada | Resposta e implementação |
| --- | --- | --- | --- |
| Perfil público | `GET /pessoas/{id}/perfil`, `GET /ongs/{id}/perfil` | Público. Pessoa voluntária aprovada e ONG ativa, sem exclusão pendente. | HTML de perfil público, `SessionPagesController`, RN032. |
| Perfil privado | `GET /conta/pessoa/dados`, `GET /conta/ong/dados` | Respectivamente Jornada e ONG titular. | `PessoaPrivateResource` ou `OngPrivateResource`. Dados de XP e confiança resumida no Resource Pessoa. |
| Editar perfil | `PATCH /conta/pessoa/{id}/dados`, `PATCH /conta/ong/{id}/dados` | Titular. Pessoa: e-mail, telefone, CEP, logradouro, complemento, cidade, bairro, UF e `pfp_pessoa_link`. ONG: descrição, e-mail, telefone, endereço, site, `pfp_ong_link` e login. As chaves seguem `PessoaController::update` e `OngController::update`, todos opcionais. | Resource privado atualizado, `AccountCredentials`. Para troca de senha na Web, use a rota de Minha conta. |
| Foto de perfil | `POST` ou `DELETE /conta/pessoa/{id}/imagem`, `/conta/ong/{id}/imagem` | Titular. POST multipart `imagem`, JPEG/PNG/WebP até 5 MiB, validação estrutural. | `201` primeiro upload, `200` mudança ou remoção. `data.url`, `mime_type`, `size_bytes`, `ManagedImageStorage`. |
| Catálogos e preferências | `GET /catalogos/habilidades`, `/recursos`, `/causas` e `/categorias-evento`. `GET /conta/pessoa/preferencias` | Catálogos públicos, preferências da Jornada autenticada. | Catálogo paginado. Preferências retornam `{habilidades,recursos,causas}` com pivot existente. |
| Alterar preferências | `POST /conta/pessoa/{id}/habilidades`, `/recursos`, `/causas`. `DELETE` no mesmo caminho com id do item. | Titular. POST habilidade `{habilidade_id,nivel_habilidade}` de 1 a 5, recurso `{recurso_id,detalhes_recurso}` até 255, causa `{causa_id}`. | `201` com lista atualizada, `200` ou `404` na remoção, `409` para associação duplicada. |
| Ranking e confiança | `GET /ranking/dados`, `GET /conta/pessoa/{pessoa}/confiabilidade` | Ranking público, query `cidade`, `busca`, `page`. Confiança detalhada para titular autorizado pela policy. | `data.cidades`, `podio`, `ranking`. Detalhe via `ConfiabilidadeService`. RN027/RN028. |
| Campanhas de XP | `GET /admin/campanhas-xp/dados`, `POST /admin/campanhas-xp`, `PATCH /admin/campanhas-xp/{campanha}` e `PATCH /admin/campanhas-xp/{campanha}/status` | `xp.campanhas.gerenciar`. Criação `nome`, `multiplicador` positivo, `inicio`, `fim`, `ativa`, `cat_evento_id`. PATCH parcial ou só `ativa` para status. | Paginador, `201` ou campanha atualizada. `CampanhaXpManagement`, log antes/depois, RN026/RN034. |
| Certificados | `GET /meus-certificados/dados`, `POST /meus-certificados/eventos/{evento}/emitir`, `GET /meus-certificados/{certificado}/pdf` | Jornada titular. Emissão depende de Evento finalizado, presença, avaliação e monitoria, quando aplicável. | Paginação simples com `evento`, `situacao`, `emitir_url`, `certificado`. Emissão idempotente com `pdf_url`, `verificar_url`; PDF privado. `CertificadoService`, RN029. |
| Verificação | `GET /certificados/verificar/dados?codigo={codigo}` | Público. Código de até 64 caracteres alfanuméricos ou hífen. | `data.valido`, `codigo_verificacao`, `nome_evento`, `total_minutos`, `emitido_em`. Web usa projeção reduzida. |
| Níveis, badges e extrato de XP | Sem rota Web de extrato ou nível | Total de XP, ranking, concessões e campanhas já têm regras executáveis. | **PARCIAL**. Níveis e badges sem regra V1 aprovada e sem contrato deferido. Extrato próprio segue expansão futura, conforme backlog. |

## F6 — Notificações, privacidade e auditoria

| Operação e tela | Método e URI | Acesso e entrada | Resposta e implementação |
| --- | --- | --- | --- |
| Central, leitura e remoção | `GET /conta/notificacoes/dados`, `GET` ou `DELETE /conta/notificacoes/{id}`, `PATCH /conta/notificacoes/{id}/lida`, `PATCH /conta/notificacoes/lidas` | Conta destinatária. Filtros `busca`, `tipo`, `leitura`, `page` na lista. | Lista `{items,total,unread,page,pages,types}`, detalhe do destinatário, `204` na remoção e `data:null` na leitura. RN031/RN032. |
| Meu protocolo LGPD | `GET`, `POST /conta/privacidade/solicitacoes` | ONG ou Jornada titular. GET `status` e `page` opcionais. POST `tipo=acesso\|correcao\|exclusao\|portabilidade\|informacao` e `descricao` opcional até 2.000. | `{items,page,pages}`, ou `201` com `data.id`. `PrivacyRequests`, RN032. |
| Atendimento LGPD | `GET /admin/solicitacoes-lgpd/dados`, `PATCH /admin/solicitacoes-lgpd/{id}/status` | `lgpd.visualizar` ou `lgpd.responder`, respectivamente. GET `status`, `per_page`. PATCH `status=pendente\|em_analise\|concluida\|recusada`, `resposta` obrigatória nos dois últimos. | Paginador com dados reduzidos para analista sem atribuição, ou caso atualizado. Analista precisa assumir antes de decidir, salvo Master. Auditoria e notificação. |
| Exclusão reversível | `POST /conta/exclusao`, `PATCH /conta/exclusao` | Titular elegível de Pessoa/ONG. POST `confirmar_exclusao` aceito. PATCH cancela antes do prazo. | `302 /login`, revoga sessões e tokens. Indeferimento por pendências ou conta administrativa. `AccountDeletion`, RN033. |
| Auditoria administrativa | `GET /admin/log-acoes/dados` | `admin.logs.visualizar`. `acao` e `per_page` opcionais. | Paginador com id, ação, ator, recurso e data. O log armazenado mantém detalhes conforme o domínio. RN034. |

Exemplo de candidatura com sessão e CSRF. `POST /candidatura/18/enviar` com `{"agenda_id":39,"declarou_estudante":false}` retorna `201` com `data.inscricao_id` e `data.status_inscricao` igual a `pendente`. `PATCH /conta/notificacoes/42/lida` retorna `{"success":true,"message":"Notificação marcada como lida.","data":null}`.

## Gestão de Eventos e Agendas

As rotas em `routes/web-event-management.php` usam sessão tipada Laravel em `AJUDAE_WEB_AUTH=true`. Envie `Accept: application/json` e `X-CSRF-TOKEN` nas escritas. O frontend pode consumir estes contratos sem Bearer. Os Services e Policies também atendem aos comandos centrais da API existente.

| Método e URI Web | Ator autorizado | Entrada e saída |
| --- | --- | --- |
| GET `/gestao/eventos/catalogos` | ONG ativa ou organizador aprovado e operacional | 200 com `data.categorias`, `data.habilidades`, `data.causas`, `data.recursos`. Cada lista contém ID e nome. |
| GET `/gestao/eventos` | Gestor, no próprio escopo | `per_page` de 1 a 100, padrão 20. 200 com paginação simples em `data`, registros em `data.data` e `data.next_page_url`. |
| GET `/gestao/eventos/{evento}` | Gestor do registro | 200 com `EventoResource`, `categoria`, `agendas`, `habilidades`, `causas`, `recursos` e IDs de proprietário e responsável. |
| POST `/gestao/eventos` | ONG ativa ou organizador independente aprovado e operacional | Campos e exemplo abaixo. 201 com Evento e Agendas persistidos em `data`. |
| PATCH `/gestao/eventos/{evento}` | Gestor do registro | Campos do Evento e listas de IDs opcionais. Cada lista enviada substitui as associações do grupo correspondente. 200 com dados atualizados. |
| POST `/gestao/eventos/{evento}/cancelar` | Gestor do registro | `motivo` obrigatório, até 2.000 caracteres. 200 com status `cancelado`. As Agendas não terminais são canceladas com histórico, autoria e notificações. |
| GET `/gestao/eventos/{evento}/imagem` | Gestor do registro | 200 com imagem gerenciada e cache privado, 304 com ETag válido. |
| POST `/gestao/eventos/{evento}/imagem` | Gestor do registro | Multipart com `imagem`. 201 no primeiro upload gerenciado, 200 na substituição. `data` contém `url`, `mime_type` e `size_bytes`. |
| DELETE `/gestao/eventos/{evento}/imagem` | Gestor do registro | 200. `url`, `mime_type` e `size_bytes` retornam nulos. |
| POST `/gestao/eventos/{evento}/agendas` | ONG proprietária ou proprietário independente | `data_inicio`, `data_fim`, `vagas_agenda`. 201 com a Agenda e reanálise do Evento quando aplicável. |
| PATCH `/gestao/agendas/{agenda}` | Gestor do Evento associado | Envie somente alterações em `data_inicio`, `data_fim` ou `vagas_agenda`. O par resultante deve durar pelo menos 30 minutos. O editor preserva a precisão dos horários que não mudaram e evita o PATCH se nada mudou. 200 com dados persistidos. |
| DELETE `/gestao/agendas/{agenda}` | ONG proprietária ou proprietário independente | 204 para Agenda fora de estado terminal, sem inscrições e com outra Agenda remanescente. |
| POST `/gestao/agendas/{agenda}/cancelar` | Gestor do Evento associado | `motivo` obrigatório. 200 com estado `cancelado` e histórico preservado. |

Gestor é a ONG ativa proprietária, a Pessoa organizadora independente proprietária ou a Pessoa organizadora designada para aquele Evento com vínculo vigente à ONG proprietária ativa. As escritas revalidam a versão de autenticação, o vínculo e o estado aplicáveis. A criação institucional cabe à ONG. A criação independente cabe ao proprietário sem vínculo vigente. RN008 e RN011 previam criação institucional por organizador vinculado. As decisões D04/D05 registram a permissão vigente.

### Criação conjunta

`nm_evento` até 64 caracteres, `descricao_evento` até 256, `modalidade_evento` em `presencial`, `online` ou `hibrido`, `cat_evento_id` de categoria existente e `vagas_evento` inteiro positivo são obrigatórios. Presencial e híbrido exigem `logradouro_evento`, `cep_evento` com oito dígitos, `cidade_evento`, `bairro_evento` e `uf_evento` com dois caracteres. `compl_evento` é opcional. `habilidades`, `causas` e `recursos` aceitam listas opcionais de IDs existentes e distintos. A titularidade vem da conta da sessão.

Cada Agenda exige `data_inicio`, `data_fim` e `vagas_agenda` inteiro positivo, com duração mínima de 30 minutos. Envie data e hora ISO 8601 com offset explícito. O backend normaliza os instantes para UTC. A Agenda controla a própria lotação e o total do Evento é informativo.

Exemplo de `POST /gestao/eventos` em JSON

```json
{
  "nm_evento": "Oficina de apoio escolar",
  "descricao_evento": "Apoio na preparação das atividades da turma.",
  "modalidade_evento": "online",
  "cat_evento_id": 1,
  "vagas_evento": 30,
  "habilidades": [],
  "agendas": [
    {
      "data_inicio": "2026-12-04T09:00:00-03:00",
      "data_fim": "2026-12-04T10:30:00-03:00",
      "vagas_agenda": 50
    }
  ]
}
```

Exemplo abreviado do 201 em sessão de ONG

```json
{
  "success": true,
  "message": "Evento criado com sucesso.",
  "data": {
    "evento_id": 100,
    "ong_id": 20,
    "pessoa_id": null,
    "responsavel_pessoa_id": null,
    "cat_evento_id": 1,
    "status_evento": "aguardando a confirmação",
    "imagem_evento_link": null,
    "vagas_evento": 30,
    "agendas": [
      {
        "agenda_id": 120,
        "evento_id": 100,
        "status_ativo": "ativo",
        "data_inicio": "2026-12-04T12:00:00.000000Z",
        "data_fim": "2026-12-04T13:30:00.000000Z",
        "vagas_agenda": 50
      }
    ]
  }
}
```

Para incluir banner na criação, use multipart com os mesmos campos, `agendas[0][data_inicio]`, `agendas[0][data_fim]`, `agendas[0][vagas_agenda]` e `imagem_evento`. Aceita JPEG, PNG ou WebP íntegros até 5 MiB, 8.000 px por lado e 25 megapixels. Na gestão, `imagem_evento_link` aponta à leitura privada enquanto a imagem estiver no armazenamento gerenciado. A leitura pública da imagem gerenciada é liberada com a publicação. No detalhe publicado, essa capa tem prioridade. Eventos sem referência gerenciada válida podem exibir a imagem legada pública. O detalhe não publica referências do disco privado.

### Repetição da criação Web

Na criação por `POST /gestao/eventos`, o cliente pode enviar o cabeçalho `Idempotency-Key` em JSON ou multipart. A chave aceita de 1 a 128 caracteres ASCII entre letras, números, ponto, sublinhado, hífen e dois-pontos. O editor integrado gera a chave e reaproveita a mesma tentativa ao reenviar uma solicitação sem confirmação.

A operação e o tipo e ID do ator delimitam a chave. Após gravação, a mesma chave com os mesmos dados validados, incluindo as Agendas na mesma ordem e o conteúdo binário do banner, devolve 201 com o ID e a projeção atual do Evento. Dados validados diferentes para a mesma chave retornam 409. Uma chave nova pode criar outro Evento com os mesmos dados. Se o Evento associado à tentativa tiver sido removido, o reenvio retorna 409. Uma falha antes do commit permite repetir a tentativa.

A chave é opcional para clientes Web existentes. O contrato Bearer mantém seu formato anterior.

Quando o navegador não consegue persistir a chave, o editor usa a sessão Laravel. Os endpoints da tabela abaixo exigem a mesma permissão de criação e as escritas usam CSRF. A sessão conserva somente a chave por ator. Ao reabrir o formulário, o gestor pode reenviar os mesmos dados e o mesmo banner ou escolher iniciar outro Evento. A tentativa continua disponível na mesma sessão até o cliente confirmar o sucesso ou cancelar essa tentativa.

| Método e URI Web | Comportamento |
| --- | --- |
| GET `/gestao/eventos/intencao` | 200 com `data.chave`, nula quando não há tentativa na sessão. |
| POST `/gestao/eventos/intencao` | 200 com a chave existente ou uma nova. Prepare a tentativa antes de enviar o Evento. |
| DELETE `/gestao/eventos/intencao` | Recebe `chave`. Retorna 204 e encerra a tentativa somente se a chave corresponde à atual. |

### Erros e compatibilidade

- 401 indica sessão ausente, expirada ou revogada. 403 indica ator inadequado ou registro fora do escopo. 404 indica recurso inexistente ou imagem sem referência gerenciada. 419 indica falha de CSRF.
- 422 indica validação por campo, inclusive `errors.agendas`, `errors["agendas.0.data_fim"]` e `errors.imagem_evento` no cadastro. 409 cobre estado incompatível, redução abaixo da ocupação ou exclusão da última Agenda. 503 cobre indisponibilidade de armazenamento na criação ou leitura.
- `POST /api/v1/eventos` e `POST /api/v1/pessoas/eventos` preservam o campo `imagem_evento_link` e exigem o array `agendas`. A API de Agenda avulsa continua disponível para um Evento existente.
- Campos de titularidade, designação e estado são definidos no servidor. No contrato Web, entradas indevidas nesses campos resultam em 422. O contrato Bearer mantém o comportamento anterior de ignorar campos extras protegidos.
- Uma falha de persistência reverte Evento, Agendas e associações. A imagem gerenciada gravada é removida ou tem a exclusão registrada para retentativa. Aprovar um Evento legado sem Agenda retorna 409. A regularização depende de cadastrar a Agenda real ou decidir o cancelamento.

## Participação e seleção

Este catálogo cobre a gestão de inscritos em F2 e participação em F4. As rotas pertencem ao grupo Web com sessão do Laravel. Envie `Accept: application/json` e cookies de sessão. Nas mutações, inclua o token CSRF usado pelo cliente HTTP Web do projeto. As rotas de gestão usam a identidade verificada dos guards `web_pessoa` e `web_ong`. O histórico e a avaliação da ONG usam `web_pessoa` com jornada pessoal.

### Autorização por registro

| Ator | Inscritos, seleção, presença, monitoria, justificativa gerencial, nota obrigatória e encerramentos |
| --- | --- |
| ONG proprietária ativa | Pode executar no próprio Evento, inclusive com organizador designado. |
| Organizador designado | Pode executar quando aprovado, com vínculo ativo com a ONG ativa do Evento e designação para aquele registro. |
| Organizador sem designação, com vínculo encerrado ou designado apenas em outro Evento | Recebe 403. |
| Proprietário independente | Pode executar no próprio Evento independente conforme a policy, estando aprovado e sem vínculo ativo. |
| Pessoa comum | Pode ler monitoria e ler ou enviar justificativa da própria inscrição pelos contratos de titularidade. Seleção, presença, decisões gerenciais e encerramentos recebem 403. |
| Administrador | As capacidades de moderação administrativa continuam disponíveis em suas rotas específicas. A gestão operacional do Evento por administrador recebe 403. |

Evento aguardando aprovação ou em reanálise pode ser consultado por gestor autorizado. Seleção, presença, avaliações e encerramentos nessa fase retornam 409. Monitoria e justificativa também validam o estado do Evento e da Agenda. Cancelamentos continuam sujeitos a RN030. Depois da finalização, monitoria estudantil e justificativa ainda podem ser decididas segundo seus casos elegíveis e exigências de auditoria.

D01 passa a exigir Evento oficialmente finalizado. O registro é aceito do instante efetivo `finalizado_em` até o mesmo horário sete dias corridos depois, inclusive, para voluntário aprovado com presença confirmada em Agenda finalizada. Agendas precisam estar terminais. Uma avaliação por Pessoa e Evento, somente `nota` de 1 a 5. Evento sem carimbo verificável não recebe nova avaliação. A nota enviada continua consultável após o prazo. Encerramento, XP e certificado independem dessa avaliação facultativa.

Para RN021, a decisão D04/D05 autoriza a ONG proprietária a registrar a nota mesmo quando há organizador designado. A nota continua obrigatória por participante presente, única por Evento e com autoria persistida. A redação de RN021 que reserva a nota ao designado quando há um deve ser reconciliada na documentação normativa.

### Rotas e respostas

Os sucessos retornam `{success, message, data}`. Sessão ausente, inválida ou expirada retorna 401. Falta de autorização retorna 403. Identificador inexistente ou avaliação/justificativa ainda não enviada retorna 404 nas respectivas consultas. CSRF ausente ou inválido retorna 419. Validação do payload retorna 422 com `{message, errors}`. Conflito de estado, elegibilidade, prazo, lotação e repetição retorna 409 com `{success: false, message, errors: null}`.

| Domínio · operação · regra | Tela futura e rota | Payload | Resposta e guarda específica | Service |
| --- | --- | --- | --- | --- |
| F2 · Consultar inscrições · RN015/RN016/RN032 | Candidatos · `GET /gestao/agendas/{agenda}/inscricoes` | Query `page`, `per_page` de 1 a 100, padrão 20, e `status` opcional (`pendente`, `aprovado`, `reprovado`, `participando`, `participou`, `não participou`). | 200, `data.data` lista de `InscricaoResource` e metadados do paginador Laravel em `data`, incluindo `total`, `current_page`, `last_page`. Inclui projeção pública da Pessoa, resumo de confiabilidade, correspondências e carta no escopo de gestão privado. | `EventoParticipationService::listarInscritos` |
| F2 · Selecionar · RN015 | Candidatos · `PATCH /gestao/inscricoes/{inscricao}/selecao` | `status_inscricao` obrigatório (`aprovado`, `reprovado` ou `participando`). | 200, `InscricaoResource`. Evento/Agenda ativos, seleção humana, transições válidas e vagas da Agenda sob lock. `pendente` permite `aprovado` ou `reprovado`. `aprovado` permite `participando`. Validação de transição inicial 422, conflito concorrente ou incompatibilidade de estado 409. | `EventoParticipationService::selecionar` |
| F4 · Histórico próprio · RN017–RN019 | Minhas participações · `GET /minhas-participacoes/dados` | Query `page`. | 200, `data.data` com `titulo`, `status_evento`, `nota`, `avaliacao_url`, `avaliacao_ate` e `agendas` com `inscricao_id`, `inicio`, `situacao` e URLs condicionais para justificativa e monitoria. Paginador simples com `next_page_url` e `prev_page_url`. | `WebParticipationController::index` e `AvaliacaoService` |
| F4 · Presença/ausência · RN019 | Gestão de participações · `PATCH /gestao/inscricoes/{inscricao}/presenca` | `presenca` booleano obrigatório. `carga_horaria` e `observacao` proibidos. | 200, `InscricaoResource` com `status_inscricao`, `presenca`, `presenca_confirmada_em`, `carga_horaria` como decimal em texto ou nulo. Agenda iniciada, Evento/Agenda ativos e inscrição elegível. | `EventoParticipationService::registrarPresenca` |
| F4 · Consultar monitoria · RN020/RN029 | Gestão de participações e histórico · `GET /gestao/inscricoes/{inscricao}/monitoria` | Sem body. | 200, `inscricao_id`, `declarou_estudante`, `status` (`nao_aplicavel`, `pendente`, `validada`, `rejeitada`), `validado_em` ISO ou nulo. Titular ou gestor autorizado. | `MonitoriaService::consultar` |
| F4 · Decidir monitoria · RN020/RN029/D03 | Gestão de participações · `PATCH /gestao/inscricoes/{inscricao}/monitoria` | `confirmada` booleano obrigatório, `justificativa` até 2.000 caracteres, exigida em rejeição ou Agenda finalizada. | 200, mesma projeção da consulta. Declaração estudantil e presença confirmada. Registra autoria e justificativa sem alterar carga ou presença. | `MonitoriaService::decidir` |
| F4 · Consultar ocorrência · RN018/RN032 | Gestão de participações e histórico · `GET /gestao/inscricoes/{inscricao}/justificativa` | Sem body. | 200, `justificativa_id`, `inscricao_id`, `status`, `motivo`, `motivo_decisao`, `enviada_em`, `decidido_em`. Titular ou gestor autorizado. 404 sem protocolo. | `JustificativaParticipacaoService::consultar` |
| F4 · Enviar justificativa · RN018/RN019 | Histórico · `POST /gestao/inscricoes/{inscricao}/justificativa` | `motivo` obrigatório, até 2.000 caracteres. | 201, mesma projeção da consulta, `status: "pendente"`. Titular em ocorrência elegível de ausência ou desistência. | `JustificativaParticipacaoService::submeter` |
| F4 · Decidir justificativa · RN018/RN027/RN034 | Gestão de participações · `PATCH /gestao/inscricoes/{inscricao}/justificativa` | `deferida` booleano e `motivo` até 2.000 caracteres, obrigatórios. | 200, mesma projeção, `status: "deferida"` ou `"indeferida"`. Gestor autorizado, sem autodeferimento. Ocorrência original preservada. | `JustificativaParticipacaoService::decidir` |
| F4 · Consultar avaliações obrigatórias · RN021/RN024 | Encerramento · `GET /gestao/eventos/{evento}/avaliacoes` | Query `page` e `per_page` de 1 a 100, padrão 20. | 200, `data.pode_avaliar` e `data.participantes` com paginação simples e lista de participantes distintos com presença confirmada em Agenda finalizada. Campos por Pessoa: `pessoa_id`, `nm_pessoa`, `nota` inteira ou nula. | `EventoParticipationService::consultarAvaliacoesVoluntarios` |
| F4 · Avaliar voluntário · RN021/D04/D05 | Encerramento · `POST /gestao/eventos/{evento}/avaliacoes/{pessoa}` | `nota` inteira de 1 a 5. | 201, `avaliacao_voluntario_id`, `evento_id`, `pessoa_id`, `nota`. Evento ativo, Agendas terminais, presença confirmada em Agenda finalizada e nota única por Evento/Pessoa. | `AvaliacaoService::registrarVoluntario` |
| F4 · Consultar nota própria sobre ONG · RN022/D01 | Minhas participações · `GET /minhas-participacoes/{evento}/avaliacao-ong` | Sem body. | 200, `data.nota`. 404 sem nota própria. Consulta permanece após o prazo. | `AvaliacaoService::consultarOng` |
| F4 · Avaliar ONG · RN022/D01 | Minhas participações · `POST /minhas-participacoes/{evento}/avaliacao-ong` | `nota` inteira de 1 a 5. | 201, `data.nota`. Somente titular elegível em Evento oficialmente finalizado, no prazo. | `AvaliacaoService::registrarOng` |
| F4 · Encerrar Agenda · RN023/RN025 | Encerramento de Agenda · `PATCH /gestao/agendas/{agenda}/finalizar` | Sem body. | 200, Agenda com `status_ativo: "finalizado"`. Exige Evento/Agenda ativos, horário encerrado e presença/ausência resolvidas. Agenda vazia pode encerrar. Consolida XP de maneira idempotente na transação. | `EventoParticipationService::finalizarAgenda`, `XpService::concederAgenda` |
| F4 · Encerrar Evento · RN024/D02/D05 | Encerramento de Evento · `POST /gestao/eventos/{evento}/finalizar` | Sem body. | 200, `EventoResource` com `status_evento: "finalizado"`. Evento ativo, com pelo menos uma Agenda, todas terminais e todos os presentes avaliados. Persiste instante e ator. | `EventoParticipationService::finalizarEvento` |

Para ambas as avaliações, campos `comentario`, `texto` e `justificativa` preenchidos são rejeitados com 422. Trate cartas e motivos como dados restritos. A API `/api/v1` preserva os métodos, caminhos e projeções existentes, com a autorização e o prazo atualizados nos Services e Policies compartilhados. A seleção e o encerramento de Agenda registram a mudança e o ator na mesma transação que efetiva a operação, conforme RN034.

O histórico inclui inscrições aprovadas, em participação, com presença ou ausência registrada, desistências e Agendas canceladas do titular. `justificativa_url` é informada quando há protocolo ou a ocorrência permite envio. `enviar_justificativa_url` só é informada para ocorrência elegível sem protocolo. `monitoria_url` oferece consulta para inscrição com monitoria aplicável. Motivos e decisões são consultados no detalhe protegido. As rotas existentes continuam validando titularidade, permissão e estado a cada requisição.

Na consulta pelo gestor autorizado e na resposta da decisão Web, `data.decidido_por` é `null` enquanto pendente. Em uma decisão registrada, traz `tipo` (`pessoa` ou `ong`) e `nome` de exibição, que pode ser nulo se a conta estiver indisponível. O titular recebe situação, motivo e data da decisão. A autoria nominal fica restrita à gestão. As respostas Bearer preservam o formato anterior.

### Exemplos

`PATCH /gestao/inscricoes/42/presenca` com `{"presenca":true}` responde 200. `data` contém `status_inscricao: "participou"`, `presenca: true`, `presenca_confirmada_em` em ISO e `carga_horaria` como `"1.00"` se a Agenda declarou uma hora.

`POST /minhas-participacoes/18/avaliacao-ong` com `{"nota":5}` responde 201 com `{"success":true,"message":"Avaliação enviada.","data":{"nota":5}}`.
