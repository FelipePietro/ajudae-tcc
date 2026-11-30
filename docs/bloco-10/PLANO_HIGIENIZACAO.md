# Plano de higienização · Fase 7.5

29 de novembro de 2026. Preparação inspecionada no checkout isolado `integracao/ajudae-v1` após o GO da Fase 7. A próxima ação depende da revisão deste plano e de autorização específica de remoção ou movimentação.

## Proposta por categoria

| Categoria | Proposta |
| --- | --- |
| A–C | Preservar código, migrations, APIs, Blade, JavaScript, CSS, ativos utilizados, configuração, infraestrutura, lockfiles, scripts úteis, testes, fixtures e a estrutura Laravel. Validar dependências e descoberta automática antes de qualquer alteração. |
| D | Consolidar documentação permanente e manter cópia estável dos contratos citados. Preservar licenças e atribuições. |
| E | Arquivar externamente os relatórios intermediários e evidências históricas classificados no inventário. Após verificar cópia, referências e autorização, a lista E serve de ponto de partida para retirada da árvore futura. |
| F | Manter artefatos gerados fora do Git e preservar o material de QA desta rodada. Os verificadores, backups, sessões e datadirs continuam no armazenamento local restrito. |
| G | Encaminhar indicadores sensíveis para confirmação e contenção em canal restrito. A detecção de padrões da árvore e do intervalo local retornou zero correspondências nos textos elegíveis. |
| H | Investigar os seis itens antes de propor mudanças. |

O snapshot inventariado tem 647 arquivos e 4.739.299 bytes. A categoria E reúne 75 caminhos e 997.383 bytes, com redução bruta potencial de 21,0% da árvore versionada. Vinte itens E têm referências literais partindo de categorias de preservação. A lista exata por caminho, tamanho e risco encontra-se no [inventário](INVENTARIO_HIGIENIZACAO.md). Os relatórios correntes usados no Bloco 10 permanecem disponíveis até aprovação e substituição de suas referências.

## Estrutura documental permanente proposta

| Destino | Conteúdo |
| --- | --- |
| `README.md` | Visão da aplicação, pré-requisitos, instalação local a partir dos lockfiles, configuração de exemplo e comandos de verificação. |
| Regras oficiais e decisões | RN001–RN034, decisões posteriores aprovadas e pendências de produto com referência rastreável. |
| Arquitetura, dados e API | Separação Pessoa e ONG, rotas Blade, sessão, API Bearer, persistência MySQL, Filesystem privado, idempotência e versões do esquema. |
| Operação e testes | Comandos de build e verificação, isolamento local de QA, configuração de deploy, rollback e operação de armazenamento. |
| `AGENTS.md` | Preservar instruções permanentes, ordem de autoridade, limites de escopo e regras de execução segura. Referências de marcos históricos podem migrar ao índice de arquivo. |

A versão oficial do TCC precisa ser identificada antes de consolidar o apêndice de schema. A comparação parcial, incluindo a tabela de idempotência e a RN024, está na [homologação](HOMOLOGACAO_NAVEGADOR.md).

## Sequência após autorização de execução

1. Fixar o SHA aprovado para a operação e revisar cada caminho E e H. Para cada retirada, confirmar referências em PHP, Blade, JavaScript, CSS, rotas, configurações, Composer, npm, Vite, PHPUnit, seeders, factories, infraestrutura e documentação. Considerar convenções de Laravel e carregamento indireto.
2. Consolidar as referências permanentes. Exportar externamente os históricos legítimos, com manifesto, caminho relativo, SHA-256 por arquivo e do pacote e leitura de verificação. Manter arquivos comprometidos segregados sob acesso restrito.
3. Aplicar o delta aprovado de documentação e arquivos. Validar os 11 commits originais e preservar autoria, pais e cadeias saneadas. Usar [auditoria local](AUDITORIA_AUTORIA.md) para os aliases e lacunas de identificação.
4. Reinstalar a partir dos lockfiles, executar Composer, Vite, Blade, rotas, PHP integrado e demonstrativo, JavaScript, MySQL descartável e jornadas críticas. Conferir infraestrutura de deploy em modo de inspeção, `git fsck`, `git diff --check` e a triagem de segurança da árvore e dos novos commits.
5. Apresentar delta e resultados para validação. A decisão de consolidação em dev depende da Fase 7.5 executada e revisada, da confirmação do P0 externo e das autorizações aplicáveis.

## Proposta de prevenção

O `.gitignore` já cobre `.env`, algumas variantes, `auth.json`, `storage/*.key`, dependências, `public/hot`, `public/build` e padrões de evidência anteriores. A proposta é estender a proteção a variantes reais de `.env`, com exceções explícitas aos templates versionados, e a caminhos identificáveis de QA, dumps, perfis, sessões, logs e pacotes locais.

```gitignore
/.env.*
!/.env.example
!/.env.template
/.qa-*/
/qa-artifacts/
/browser-profiles/
/datadirs/
/local-dumps/
/local-exports/
/storage/framework/sessions/*
!/storage/framework/sessions/.gitignore
/storage/logs/*
!/storage/logs/.gitignore
/Zips/
```

Conferir os padrões com `git check-ignore` em casos de aceitação e exceção. Usar controle preventivo de segredos no commit e na revisão do delta com saída restrita a caminho e classe. A escolha da ferramenta deve preservar os lockfiles da aplicação e o fluxo de trabalho da equipe.

## Histórico e segurança

A triagem da Fase 7.5 examinou 643 textos da árvore e 171 blobs textuais únicos de 24 commits sobre a base. Quatro ocorrências binárias foram classificadas por metadados. Qualquer descoberta em referências externas ou material anteriormente comprometido demanda contenção própria, com definição de alcance, decisão do proprietário e medidas verificáveis em canal restrito. A retirada de arquivos do checkout futuro não altera objetos Git existentes.

Os dois MySQL descartáveis concluíram desligamento normal registrado em log. O Laravel local também foi encerrado. Os backups históricos e os dados sintéticos permanecem na área local acordada.
