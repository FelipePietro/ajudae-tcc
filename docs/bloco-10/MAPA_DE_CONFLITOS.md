# Bloco 10 — Conflitos e comparação funcional

29 de novembro de 2026. Integração local a partir de `74609bf`. A resolução preservou a autoria e os commits de entrada.

| Caminho | Conciliação | Evidência na árvore integrada |
| --- | --- | --- |
| `resources/js/identity.js` | Conflito textual Felipe × João Pedro. Enrico conciliado depois sem conflito. | Inicializações de cadastro, validação, padrinhos, promoção, Eventos de organizador, perfil, preferências e gestão de Eventos. Mantidos os inicializadores existentes, inclusive os de moderação e participação que acionam as novas operações de Luiz Miguel. A proteção de retorno a uma página de sessão em cache continua ativa. |
| `resources/views/perfil/area-privada.blade.php` | Conflito textual Felipe × João Pedro. | `data-csrf`, titular derivado de `web_account`, foto e iniciais, parciais de documentos e apadrinhamento, preferências, XP e confiabilidade permanecem juntos. |
| `resources/views/ong/painel_ong.blade.php` | Automática, Felipe × Enrico. | Área institucional mantém a projeção autenticada. Atalhos de gestão por capacidade e entradas de Eventos foram preservados. |
| `resources/views/ong/meus-eventos.blade.php` | Automática, Enrico × Luiz Miguel. | Editor e navegação de Eventos preservados. A inclusão de gestão de participação mantém o escopo do Evento escolhido. |
| `tests/Feature/Bloco9WebAccountOperationsTest.php` | Automática, Felipe × Luiz Miguel. | Cinco casos incluem sessão e senha, preferências, documentos do titular, capacidades de campanhas e conclusão de apadrinhamento. |
| `tests/Feature/Bloco9WebEventParticipationTest.php` | Automática, Enrico × Luiz Miguel. | Três casos incluem autoria e XP idempotente, gestão pelo proprietário ou designado em escopo e confiabilidade exibida em separado. |
| `docs/bloco-9/CATALOGO_WEB.md` | Automática, Enrico × Luiz Miguel. | Contratos de criação de Eventos, participação, documentos, filas e privacidade coexistem. |

O merge de João Pedro reaproveitou o resultado histórico de `8c243a4` para os dois arquivos em conflito após conferir o diff combinado dos pais e os controles de ambas as entregas. Nenhuma referência histórica de integração foi importada. Os caminhos conciliados automaticamente foram inspecionados por conteúdo e comparados à composição anterior.

## Recuperação funcional

O commit local `78c20bc` aplicou o delta funcional de `75b3427^..75b3427` após `git apply --check --index`. O delta ficou restrito aos três arquivos abaixo.

- `app/Http/Controllers/SessionPagesController.php` injeta os campos permitidos e a imagem nos formulários de edição Pessoa e ONG.
- `resources/js/modules/account-preferences.js` usa elementos DOM e `textContent` para nomes e detalhes de habilidades, recursos e causas.
- `tests/Feature/IntegratedNavigationTest.php` alinha as fixtures SQLite com as relações consultadas e verifica os dados de edição, preferências do titular e limites da projeção pública.

A árvore imediatamente após esse reaproveitamento corresponde funcionalmente à árvore de `75b3427`. A comparação de blobs encontrou quatro arquivos funcionais com diferenças exclusivamente de espaços finais, confirmadas linha a linha. A normalização local `875166a` corrigiu 26 linhas indicadas por `git diff --check` em cinco arquivos, incluindo a linha em branco no fim de um relatório. Os seis JSONs foram excluídos pela escolha do candidato saneado e duas notas de QA preservam a referência ao arquivamento restrito. As regras adicionais do `.gitignore` continuam presentes. Os relatórios novos e o registro central pertencem à documentação desta rodada.
