# DIRETRIZ PERMANENTE — HIGIENIZAÇÃO FINAL DO REPOSITÓRIO AJUDAÊ

Adicione ao planejamento do Bloco 10 uma nova etapa obrigatória:

**FASE 7.5 — Higienização, segurança e preparação definitiva do repositório.**

Esta fase será executada após a homologação funcional da Fase 7 e antes da consolidação das entregas na dev.

Não execute a limpeza agora.

Os documentos e relatórios atuais continuam necessários para conduzir as fases de validação e correção.

## 1. Objetivo

Preparar um repositório profissional, organizado, seguro e restrito aos arquivos necessários para funcionamento, manutenção, testes, desenvolvimento e implantação do Ajudaê.

O repositório definitivo não deverá manter artefatos desnecessários produzidos durante as etapas de desenvolvimento assistido por IA.

## 2. Arquivos que deverão ser preservados

Preserve:

- Código funcional da aplicação.
- Models, Controllers, Services, Policies e Middleware.
- Rotas Web e API.
- Views, JavaScript e CSS.
- Imagens e recursos utilizados pela aplicação.
- Migrations existentes.
- Factories e seeders legítimos.
- Testes automatizados úteis.
- Fixtures sintéticas necessárias aos testes.
- Arquivos de configuração.
- Lockfiles.
- Configurações de build.
- Configurações de infraestrutura.
- Templates de ambiente sem credenciais.
- Documentação permanente necessária para manutenção.
- Estrutura de diretórios requerida pelo Laravel.
- Licenças e atribuições de terceiros.
- Autoria e histórico legítimo das contribuições dos integrantes.

A existência de arquivos de teste ou fixtures não constitui motivo suficiente para remoção.

## 3. Arquivos candidatos à remoção

Identifique:

- Relatórios intermediários do Codex.
- Documentação dos blocos de desenvolvimento.
- Relatórios históricos de QA.
- Manifestos intermediários.
- Evidências brutas de testes.
- Capturas de tela.
- Logs.
- Arquivos temporários.
- Checkouts auxiliares.
- Diretórios de QA.
- Perfis de navegador.
- Cookies.
- Sessões.
- Bancos locais.
- Datadirs.
- Dumps SQL desnecessários.
- ZIPs de entregas.
- Backups.
- Binários não necessários.
- Dependências instaladas.
- Scripts descartáveis.
- Arquivos de debugging.
- Prompts históricos.
- Documentação redundante.
- Recursos comprovadamente obsoletos.
- Arquivos contendo informações privadas.

A identificação inicial não autoriza a exclusão automática.

## 4. Inventário obrigatório

Antes de remover qualquer arquivo, produza um inventário contendo:

- Caminho.
- Tamanho.
- Tipo.
- Situação no Git.
- Finalidade.
- Referências existentes.
- Dependências.
- Risco de remoção.
- Presença no histórico.
- Possível presença de dados sensíveis.
- Classificação.
- Ação recomendada.

Classifique cada arquivo ou conjunto de arquivos como:

A. Essencial para execução.

B. Essencial para build ou deploy.

C. Útil para desenvolvimento ou testes.

D. Documentação permanente.

E. Artefato histórico dispensável.

F. Arquivo temporário ou gerado.

G. Material sensível ou comprometido.

H. Finalidade indeterminada.

Arquivos das categorias A–D devem ser preservados.

Arquivos da categoria H exigem investigação complementar.

## 5. Auditoria de dependências

Antes de propor uma remoção, verifique referências em:

- Código PHP.
- Blade.
- JavaScript.
- CSS.
- Rotas.
- Configurações.
- Composer.
- npm.
- Vite.
- PHPUnit.
- Scripts.
- Seeders.
- Factories.
- Configurações de infraestrutura.
- Documentação permanente.

Não considere um arquivo inutilizado apenas porque não foi localizado em uma busca textual simples.

Considere carregamento dinâmico, convenções do Laravel, descoberta automática e referências indiretas.

Não remova código funcional ou altere o modelo de dados nesta fase.

## 6. Preservação externa

Os relatórios históricos que não precisarem permanecer no repositório deverão ser preservados em armazenamento local durável e separado.

Organize um arquivo histórico do desenvolvimento, contendo os documentos legítimos das etapas anteriores.

Não inclua material comprometido em pacotes destinados ao compartilhamento.

Mantenha evidências sensíveis em armazenamento restrito somente quando sua preservação for necessária e autorizada.

Registre hashes dos pacotes preservados.

Não descarte backups históricos indiscriminadamente.

## 7. Documentação final

Consolide apenas a documentação necessária para o futuro desenvolvimento e manutenção.

Avalie a preservação de:

- README.
- Regras de negócio aprovadas.
- Arquitetura.
- Instruções de instalação.
- Configuração de ambiente.
- Referência da API.
- Execução dos testes.
- Build e deploy.

Não mantenha relatórios de cada bloco apenas por terem sido produzidos anteriormente.

Avalie se o AGENTS.md contém orientações permanentes úteis ou somente instruções históricas de desenvolvimento.

Não altere regras de negócio nem a documentação acadêmica para acomodar mudanças no código.

## 8. Auditoria de segurança

Realize uma varredura da árvore final e de todos os commits que serão introduzidos na dev.

Procure:

- APP_KEY preenchida.
- Tokens.
- Senhas.
- Chaves privadas.
- Cookies.
- Sessões.
- Perfis de navegador.
- Credenciais de serviços externos.
- Documentos pessoais.
- Dumps com dados privados.
- Logs sensíveis.
- Arquivos compactados suspeitos.
- Artefatos de QA.
- Configurações indevidamente versionadas.

Não imprima os valores encontrados.

Diferencie fixtures sintéticas, placeholders e possíveis credenciais reais.

A ausência de arquivos sensíveis na árvore final não comprova sua ausência no histórico Git.

Caso sejam encontrados materiais comprometidos em commits anteriores, apresente um plano específico de contenção e saneamento.

Não reescreva histórico sem autorização.

## 9. Prevenção de novos incidentes

Revise o `.gitignore`.

Garanta proteção adequada contra versionamento acidental de:

- Arquivos `.env` reais.
- Logs.
- Dependências instaladas.
- Diretórios temporários.
- Artefatos de QA.
- Perfis de navegador.
- Datadirs.
- Dumps locais.
- Arquivos de sessão.
- Caches.
- ZIPs de entregas.
- Arquivos locais de configuração.

Preserve exceções legítimas, como `.env.example` e fixtures utilizadas pelos testes.

Avalie mecanismos de prevenção de segredos e verificação pré-commit compatíveis com o projeto.

Não introduza dependências desnecessárias na aplicação.

## 10. Preservação de autoria

A limpeza não deverá eliminar o histórico legítimo dos participantes.

Audite nomes, autores, e-mails e commits dos seis integrantes.

Preserve os commits originais ou saneados legitimamente.

Não utilize squash indiscriminado.

Não reatribua autoria sem fundamento.

Não invente contribuições.

Não reescreva todo o histórico apenas para remover relatórios sem conteúdo sensível.

## 11. Proposta de limpeza

Antes de executar exclusões, apresente:

- Lista de arquivos a remover.
- Lista de arquivos a preservar.
- Lista de arquivos a arquivar externamente.
- Achados de segurança.
- Impactos sobre build, testes e execução.
- Impactos sobre o histórico.
- Estratégia de prevenção.
- Estimativa da redução de tamanho da árvore versionada.

Aguarde autorização específica para executar a remoção.

## 12. Validação posterior à limpeza

Após autorização e execução, valide novamente:

- Instalação por meio dos lockfiles.
- Composer.
- Build Vite.
- Compilação Blade.
- Rotas.
- Testes PHP.
- Testes JavaScript.
- Persistência.
- Jornadas principais.
- Configurações de deploy.
- Integridade Git.
- Ausência de dependências quebradas.
- Ausência de arquivos sensíveis.
- Compatibilidade com a documentação acadêmica.

Sempre que possível, valide a instalação em um checkout novo, utilizando apenas os arquivos efetivamente versionados.

Isso deve comprovar que a aplicação não depende de arquivos locais ou artefatos removidos.

## 13. Restrições

Continua vigente o congelamento funcional do projeto.

Não estão autorizadas:

- Novas funcionalidades.
- Mudanças estruturais.
- Grandes refatorações.
- Alterações no modelo de dados.
- Remoção arbitrária de código.
- Push.
- Merge remoto.
- Force-push.
- Reescrita de histórico.
- Exclusão de branches remotas.
- Deploy.

## 14. Critério de conclusão

O repositório deverá estar:

- Funcional.
- Seguro.
- Organizado.
- Reproduzível.
- Livre de artefatos desnecessários.
- Livre de credenciais indevidamente versionadas.
- Compatível com a documentação do TCC.
- Com os testes úteis preservados.
- Com a autoria dos integrantes preservada.
- Pronto para consolidação na dev.

Registre esta fase no planejamento, mas não a execute até concluirmos as Fases 4, 5, 6 e 7.
