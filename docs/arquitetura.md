# Arquitetura do Ajudaê

O Laravel serve Blade e endpoints JSON Web com sessão tipada e proteção CSRF. A API versionada usa Sanctum e abilities para rotas privadas. Controllers e Form Requests tratam o protocolo, Policies e middleware delimitam acesso, Services aplicam regras e transações, e Resources controlam projeções. Pessoa e ONG têm identidades distintas. O contexto da navegação não concede permissão.

As rotas ficam em [routes](../routes), as views Blade em [resources/views](../resources/views) e os módulos JS carregados pelo Vite em [resources/js](../resources/js). O [contrato Web e Bearer](api.md) descreve as superfícies. No modo demonstrativo, rotas e dados sintéticos sustentam os percursos visuais. O modo integrado usa o MySQL e autorização reais.

Documentos e imagens usam discos configuráveis. A autorização antecede a leitura de documentos privados. Imagens públicas passam por endpoints controlados pelo Laravel. O PDF de certificado é montado sob demanda a partir dos dados consolidados. Consulte [banco](banco-de-dados.md) e [operação](deploy.md).
