# Bloco 10 — Registro de falhas e correções

29/11/2026. Referência de entrada `46d4a18`. Os IDs do [quadro de pendências](PENDENCIAS_V1.md) foram preservados.

## Defeito funcional corrigido

| ID | Gravidade e regra | Reprodução, causa e correção | Verificação |
| --- | --- | --- | --- |
| PF-02 | P1 · RN032 · PATCH de perfil Pessoa | Ao limpar o complemento, o formulário omitia a chave do PATCH. O backend já aceitava `null` e preservava valores quando o campo era omitido. O módulo agora envia `compl_pessoa: null` quando o campo presente está vazio e renderiza o retorno nulo como vazio. Os demais campos conservam a semântica anterior. | O teste focal falhou antes da correção porque o payload não incluía `compl_pessoa`. O reteste passou e verificou ID e CSRF. HTTP autenticado gravou o complemento, limpou e confirmou `IS NULL` no MySQL. A ONG, fotos, projeções e preferências foram retestadas no mesmo recorte. Commit `999593c`. |

Os três testes novos em `tests/Frontend/account-profile-preferences.test.mjs` cobrem pré-preenchimento Pessoa/ONG, exclusão de campos restritos no payload, CSRF, escopo do titular e renderização de nomes e detalhes com `textContent`. O ensaio HTTP de perfil verificou reconsulta após gravação, alteração de outro titular negada, imagem multipart e remoção, associação e rejeição de duplicidade em causas, habilidades e recursos. As suítes de persistência mantiveram a autorização no servidor.

## Falhas de ambiente e de ensaio

| Frente | Sintoma e causa | Resolução e impacto |
| --- | --- | --- |
| Fase 4 | O launcher do MySQL no Windows e o arquivo de PID identificavam processos diferentes por causa do monitor. | A verificação bloqueou migrations. Retomada do datadir original com `--no-monitor`, UUID e PID confirmados. |
| EV-04 | A fixture SQL do upgrade tentou inserir timestamps em `cat_evento`, tabela que não tem essas colunas. | Fixture ajustada. A atualização, a proteção de unicidade e o rollback/reapply passaram. |
| ID-02 / PA-02 | O cliente HTTP de teste esperava abrir o painel administrativo com um ator sem capacidade. | O 403 era o controle esperado. O cliente passou a obter o CSRF na página de conta, preservando as verificações de negação no servidor. QA-R01/R02 passaram. |
| EV-01/03, PF-03, PA-01, ID-03 | A primeira captura de concorrência filtrava apenas operações `Query`, omitindo as consultas preparadas PDO marcadas `Execute`. | O observador passou a contar ambos os comandos. A segunda execução demonstrou dois IDs de conexão MySQL em espera e estado final íntegro nos seis cenários. |
| CP-02 | O cliente MySQL na configuração padrão do Windows emitiu bytes incompatíveis com UTF-8 ao ler `não lido`. | Charset `utf8mb4` explícito no cliente de QA. O problema estava na coleta de evidência, fora da aplicação. |

## Ajustes P2 isolados

- Pint aplicado exclusivamente nos três PHP registrados na Fase 3. Ajustou a construção equivalente de uma exceção, a ordenação de imports e uma linha em branco. Commit `1db923f`.
- A classe antiga `App\View\Components\Botao` estava fora do autoload, sem chamadas no projeto e apontava a uma view ausente. Foi removido somente o arquivo `app/View/Components/botao-primario.php`. A view Blade ativa `resources/views/components/botao-primario.blade.php` permaneceu em uso e passou pela compilação e pelas suítes. O modo estrito do Composer verificou o aviso PSR-4.

A lacuna CP-03 permanece trabalho de produto. A inspeção de `routes/console.php`, comandos e Services encontrou o agendamento de renovação de antecedentes, sem gatilho de lembrete de Evento abandonado. O incidente P0 externo e os itens D06–D10 permanecem abertos nos respectivos escopos.

## Revisão pela diretriz de congelamento

O diff entre `46d4a18` e o candidato funcional foi revisado após o recebimento da [diretriz permanente](DIRETRIZ_CONGELAMENTO_ESCOPO.md). A limpeza opcional usa a nulabilidade existente de `compl_pessoa`. Os três novos testes exercitam módulos existentes. O Pint e a limpeza de código inativo preservam as views e contratos. A rodada preservou as migrations rastreadas, rotas, Models, relacionamentos e regras vigentes. As alterações realizadas cabem no escopo congelado.

## Fase 7 · 29/11/2026

Foram investigadas interrupções de navegação, seletores de controles dinâmicos, estado compartilhado de fixtures, semântica de CSRF do Laravel e formato JSON das sessões de QA. O reteste isolado encerrou os 26 cenários definidos no roteiro. Zero defeitos funcionais novos reproduzidos e zero correções de aplicação nesta rodada.

| Ocorrência de verificação | Diagnóstico e resolução |
| --- | --- |
| Perfil, revisão administrativa e promoção | O roteiro procurava campos de identidade não projetados, elementos ocultos das abas e um seletor anterior à recarga de uma fila. O reteste percorreu as abas e aguardou o controle renderizado. |
| CSRF e expiração | Laravel aceita a origem do próprio navegador pelo metadado Fetch. A requisição sem demonstração de origem e sem token retornou 419. Para testar inatividade, foi ajustado somente o timestamp na sessão JSON sintética recém-criada. |
| Candidatura e revalidação | O rádio não carrega ID em `value`, que vem do catálogo da agenda. A troca de responsável havia devolvido a fixture à reanálise, conforme regra existente. Reaprovada pela UI antes do reteste público. |
| Recuperação de resposta | O roteiro descartou a resposta após o compromisso real no MySQL; a repetição isolada confirmou o replay local e o fallback de sessão. |

A lacuna CP-03 e a diferença entre o apêndice acadêmico consultado e a tabela de idempotência continuam como pendências documentais e de produto. [Evidências sanitizadas](HOMOLOGACAO_NAVEGADOR.md)
