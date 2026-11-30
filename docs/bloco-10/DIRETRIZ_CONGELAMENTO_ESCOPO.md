# DIRETRIZ PERMANENTE — CONGELAMENTO DO ESCOPO FUNCIONAL DO AJUDAÊ

Esta instrução complementa e prevalece sobre quaisquer autorizações anteriores que permitam expansão funcional, alterações estruturais ou mudanças de arquitetura.

A documentação acadêmica do Trabalho de Conclusão de Curso do Ajudaê já foi concluída.

Portanto, a partir deste momento, o escopo funcional, a arquitetura, as regras de negócio e o modelo de dados do projeto estão congelados.

Nosso objetivo exclusivo é corrigir, integrar, estabilizar, validar e homologar aquilo que já foi desenvolvido e documentado.

## 1. Alterações autorizadas

- Correção de defeitos comprovados.
- Correção de regressões.
- Correção de falhas de integração entre frontend e backend.
- Correção de falhas de autenticação e autorização.
- Correção de vulnerabilidades.
- Correção de inconsistências de persistência.
- Correção de problemas de concorrência.
- Correção de validações existentes.
- Correção de rotas e contratos existentes.
- Ajustes pontuais em interfaces existentes.
- Criação e atualização de testes automatizados.
- Ajustes de configuração e infraestrutura.
- Finalização da conexão de funcionalidades já implementadas aos respectivos contratos existentes.

Toda correção deve preservar o comportamento funcional previsto na documentação do projeto.

## 2. Alterações expressamente proibidas

- Criação de novas funcionalidades.
- Criação de novos módulos.
- Criação de novas telas que ampliem o escopo.
- Criação de novas regras de negócio.
- Alteração arbitrária das regras existentes.
- Mudanças de arquitetura.
- Grandes refatorações.
- Reformulação visual abrangente.
- Introdução de novas tecnologias sem necessidade comprovada.
- Criação de novas entidades.
- Criação de novas tabelas.
- Criação de novos atributos no banco de dados.
- Alteração de cardinalidades e relacionamentos.
- Alteração estrutural do modelo de dados.
- Criação de migrations que modifiquem o modelo de dados.
- Alteração de migrations históricas sem autorização.
- Implementação de funcionalidades que estejam apenas no backlog ou tenham sido propostas para versões futuras.

A execução das migrations já existentes e aprovadas em ambientes descartáveis permanece autorizada.

## 3. Tratamento de defeitos que exigem mudanças estruturais

Caso seja identificado um defeito cuja resolução aparentemente exija alteração do banco de dados, criação de migration, mudança de arquitetura ou ampliação funcional:

1. Reproduza o defeito.
2. Identifique a causa raiz.
3. Investigue alternativas compatíveis com a estrutura existente.
4. Documente o impacto.
5. Apresente a menor alteração possível.
6. Solicite autorização específica antes de implementar qualquer mudança estrutural.

Não realize a alteração unilateralmente.

Continue trabalhando nas demais pendências independentes.

## 4. Documentação como limite de escopo

As regras de negócio, os contratos aprovados, a modelagem e a documentação acadêmica devem orientar as correções.

A existência de uma pendência no backlog não representa autorização para implementá-la.

Diferencie:

- Funcionalidade existente com defeito.
- Funcionalidade existente com integração incompleta.
- Funcionalidade documentada, mas ausente.
- Funcionalidade não documentada.
- Proposta de evolução futura.

Somente as duas primeiras categorias estão automaticamente autorizadas para correção nesta etapa.

Funcionalidades documentadas, mas completamente ausentes, devem ser reportadas para decisão.

Funcionalidades não documentadas e evoluções futuras não devem ser implementadas.

## 5. Decisões de produto

Preserve as decisões anteriormente aprovadas.

Não utilize D06–D10 ou outras decisões abertas como justificativa para criar funcionalidades ou modificar comportamentos estruturais.

Caso exista divergência entre código, regras de negócio e documentação acadêmica, registre-a e solicite orientação quando a resolução não for inequivocamente uma correção.

## 6. Continuidade das fases atuais

Continue executando as Fases 4, 5 e 6 normalmente, respeitando estas restrições.

Permanece autorizada a validação em MySQL descartável, incluindo migrations existentes, testes de persistência, concorrência, autorização e integridade.

Corrija os defeitos encontrados utilizando prioritariamente os mecanismos e estruturas já existentes.

Revise também quaisquer alterações realizadas nesta rodada antes do recebimento desta instrução.

Identifique se alguma delas extrapola o escopo congelado.

Não reverta indiscriminadamente alterações legítimas. Apresente eventuais divergências para revisão.

## 7. Alteração do planejamento posterior

A Fase 9 deixa de ser uma fase de desenvolvimento de novas funcionalidades.

Sua nova finalidade será:

**FASE 9 — Conformidade funcional e documental, estabilização e fechamento da V1.**

O objetivo será garantir que o sistema corresponda ao escopo documentado, corrigindo apenas defeitos e inconsistências existentes.

As evoluções futuras deverão permanecer registradas no backlog, sem implementação.

## 8. Critério final

Não queremos aumentar o sistema.

Não queremos alterar sua proposta.

Não queremos modificar o modelo de dados.

Não queremos comprometer a correspondência entre a aplicação e a documentação do TCC.

Queremos exclusivamente que o Ajudaê existente funcione corretamente, com estabilidade, segurança, persistência e respeito às regras de negócio aprovadas.

Considere esta diretriz permanente para todas as próximas fases do projeto.
