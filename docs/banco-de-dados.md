# Banco de dados

A referência implementada é o conjunto de [migrations](../database/migrations) em MySQL 8.4. O schema local homologado tem 31 migrations, 48 tabelas incluindo `migrations` e 62 chaves estrangeiras.

Pessoa e Agenda se relacionam por inscrição. Evento possui Agendas com vagas próprias. Certificados são únicos por Pessoa e Evento. A tabela `evento_criacao_idempotencia` registra intenções de criação por ator e protege reenvios. A carga de certificado em minutos vem das Agendas elegíveis. Regras e decisões estão em [RN001–RN034](../Ajudae_Regras_de_Negocio_V1.md) e [Decisões](decisoes.md).

O upgrade legado de certificados preserva a política de interromper com segurança quando já há certificados no esquema antigo. O teste do upgrade usa uma instância descartável dedicada. A instalação limpa aplica o histórico existente, com schemas exclusivos de QA.

A cópia acadêmica anteriormente cotejada não apresentou a tabela de idempotência na extração do apêndice SQL. A confirmação da edição oficial e a auditoria exaustiva de conformidade pertencem à [Fase 9](planejamento.md). A divergência documental não altera o schema homologado.
