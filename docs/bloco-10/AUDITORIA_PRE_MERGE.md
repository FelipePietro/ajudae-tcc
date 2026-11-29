# Bloco 10 — Auditoria pré-merge

29 de novembro de 2026. Escopo local, contra `74609bfd03cfbdbfa8dbfdcaf603c5dabd91794e`. As quatro entregas foram aprovadas para composição no clone isolado.

| Entrega | Referência exata | Commits examinados | Caminhos e versões de blobs | Parecer |
| --- | --- | --- | --- | --- |
| Felipe · Identidade e cadastros | `4fec7ee948f85d6ebb8eba2e0b2ffa232cf04016` | 5 · `63c2a95`, `70cc9ac`, `3826a84`, `fbd7a4e`, `4fec7ee` | 28 caminhos, 31 versões | APROVADA. Campos de senha, credenciais de teste isoladas e identificadores de fixtures demonstrativas ou de testes. |
| João Pedro · Perfis e gamificação | `18a4d3e65505ee0367de273d7c80010cff9b4651` | 1 · `18a4d3e` | 12 caminhos, 12 versões | APROVADA. O identificador formatado é do fallback demonstrativo. O reparo de perfil segue registrado no mapa de conflitos. |
| Enrico · Eventos e candidaturas | `3d929d269ddb7869b5d0d9f2018f3911dbf1b2b0` | 2 · `6a8aa17`, `3d929d2` | 31 caminhos, 39 versões | APROVADA. O token é lido do documento Web em tempo de execução. Relatórios registram infraestrutura descartável. O lockfile aponta ao registro público do npm e as origens registradas têm integridade. |
| Luiz Miguel · Participação e administração | `4e308115ae5d6306474c4a79aa419f3f48dbccf9` | 3 · `ec4d9d4`, `5132856`, `4e30811` | 42 caminhos, 46 versões | APROVADA. Os valores sinalizados pertencem a testes sintéticos. O template de ambiente permaneceu idêntico ao da base nos três commits. |

## Método e limites

- O inventário percorreu os 11 commits e examinou as 128 versões de blobs por caminho nas quatro entregas, além das mensagens de commit, modos Git e nomes de arquivos. Cada mudança foi comparada ao pai, incluindo possíveis arquivos removidos depois. A varredura de caminhos também considerou remoções e renomes como exclusão e adição. Nenhuma das quatro cadeias apresentou caminho removido nessa comparação.
- A varredura local por padrões incluiu chaves privadas, tokens de provedores, JWT, chaves de aplicação, URLs com credenciais, cabeçalhos e cookies literais, atribuições sensíveis, números de documentos, arquivos de ambiente, dumps, perfis, ZIPs, binários, dependências empacotadas e artefatos de QA. Os relatórios e as ocorrências foram revistos em contexto, com valores suprimidos da saída. Gitleaks e TruffleHog estavam indisponíveis. A detecção por padrões pode deixar passar formatos desconhecidos ou valores ofuscados.
- Não houve achado de credencial potencialmente real, material privado ou arquivo comprometido nas quatro referências. As menções de QA dizem respeito a relatórios Markdown de trabalho e a código de teste. A revisão da configuração procurou alterações de ambiente e exposição de rotas. A confirmação de HTTPS, segredo de runtime e armazenamento externo fica para homologação.
- A ancestralidade autorizada exclui `9848392`, `d77b4ac`, `5f61a63`, `ab79508` e os candidatos históricos `75b3427` e `1c8b34f`. O conjunto inicial do clone independente ficou com exatamente 1.978 objetos, igual à união dos objetos alcançáveis pelos quatro SHAs aprovados. A importação foi selecionada por SHA, sem tags, sem referência remota desatualizada e sem histórico extra.
- Os arquivos do delta foram mantidos em separado dos backups. A publicação continua suspensa. A Fase 0 confirmou a exposição na referência pública original `d77b4ac`. A revogação da sessão externa e o descarte de possível reutilização da chave de aplicação seguem sem confirmação. O titular da sessão precisa confirmar a contenção. A equipe proprietária deve conferir a chave nos ambientes aplicáveis e coordenar tratamento de referências e cópias externas mediante autorização.

## Preservação local

O diretório `%LOCALAPPDATA%/Ajudae/Bloco-10-2026-11-29/preservacao` foi criado com ACL de herança desativada e acesso concedido à identidade Windows da execução. Cada bundle anuncia uma referência e contém seu histórico alcançável completo. A restauração foi ensaiada em um repositório bare novo, com SHA conferido, comparação do conjunto de objetos e `git fsck --strict`. O inventário dos objetos também excluiu os commits conhecidos da exposição. O bundle de `75b3427` guarda os seis JSONs históricos na área restrita de preservação.

| Pacote | Referência restaurada | Commits | Objetos | SHA-256 |
| --- | --- | ---: | ---: | --- |
| `historico-75b3427.bundle` | `75b342738be06d33333c7135ce350fca414a246d` | 87 | 2059 | `1ea0dc31238e8d96021233e7f4ce46846bbc9d3597e2e493da5247f86f4302e2` |
| `saneado-4e30811.bundle` | `4e308115ae5d6306474c4a79aa419f3f48dbccf9` | 74 | 1802 | `d3561404de4c42eb6c681d90b392f8a654a15169f46cbc8eed81403bc2f1ad58` |

Os ZIPs históricos e os relatórios de 27/11 e da Fase 0 foram copiados para a mesma área. O `SHA256SUMS.txt` registra seus hashes. Os originais permanecem nos locais de origem. O teste de recuperação usou `git bundle verify`, `git fetch --no-tags` para a referência anunciada e verificação do SHA restaurado.
