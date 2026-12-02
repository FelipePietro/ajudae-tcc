<div align="center">

# Ajudae

### Plataforma Digital Gamificada para Gestão e Conexão de Voluntários em Eventos Sociais

**Conectando pessoas, organizações e oportunidades de voluntariado.**

[![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)](https://laravel.com/)
[![PHP](https://img.shields.io/badge/PHP-8.4-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Railway](https://img.shields.io/badge/Railway-Deploy-131313?logo=railway&logoColor=white)](https://railway.com/)
![Versão](https://img.shields.io/badge/Vers%C3%A3o-V1-16834A)

[**Acessar a plataforma**](https://ajudae-tcc-production.up.railway.app) · [**Trabalho acadêmico completo (PDF)**](https://drive.google.com/file/d/1IgxY8xI7SLwZbiShbPUqT1LQgXMAUVgn/view?usp=sharing) · [**Documentação técnica**](docs/arquitetura.md)

Trabalho de Conclusão de Curso — Técnico em Desenvolvimento de Sistemas  
ETEC de Guarulhos · 2026

</div>

> [!IMPORTANT]
> A implantação disponível no Railway destina-se à demonstração acadêmica. Utilize exclusivamente dados e documentos sintéticos. Não envie informações pessoais reais. A disponibilidade do ambiente depende dos recursos de hospedagem.

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Objetivos](#objetivos)
- [Funcionalidades](#funcionalidades)
- [Perfis de acesso](#perfis-de-acesso)
- [Jornada do voluntariado](#jornada-do-voluntariado)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Banco de dados](#banco-de-dados)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Instalação local](#instalação-local)
- [Testes e homologação](#testes-e-homologação)
- [Documentação](#documentação)
- [Escopo e limitações](#escopo-e-limitações)
- [Equipe](#equipe)

## Sobre o projeto

O **Ajudae** é uma plataforma Web desenvolvida para aproximar pessoas interessadas em trabalho voluntário de organizações sociais e organizadores de iniciativas comunitárias. O projeto reúne, em um único ambiente, a divulgação de oportunidades, a gestão de eventos, as candidaturas, o acompanhamento de participações e o reconhecimento do envolvimento dos voluntários.

A proposta parte de dificuldades como a divulgação descentralizada de oportunidades, a gestão manual de inscrições e a falta de mecanismos para acompanhar a trajetória de participação voluntária. A gamificação complementa a experiência por meio de pontos de experiência (XP), classificação e campanhas, enquanto os certificados registram participações elegíveis.

O sistema foi desenvolvido como Trabalho de Conclusão de Curso do Técnico em Desenvolvimento de Sistemas da ETEC de Guarulhos.

## Objetivos

- Facilitar a descoberta de oportunidades de voluntariado.
- Centralizar a gestão de eventos, agendas e candidaturas.
- Auxiliar organizações sociais na seleção e no acompanhamento dos participantes.
- Reconhecer a participação voluntária por meio de gamificação e certificação.
- Promover relações de confiança mediante mecanismos de validação, acompanhamento e controle de acesso.

## Funcionalidades

| Módulo | Recursos disponíveis na V1 |
| --- | --- |
| Identidade e contas | Cadastro de Pessoas e ONGs, autenticação, edição de perfil, alteração de senha e validação administrativa. |
| Preferências | Cadastro de causas de interesse, habilidades e recursos disponíveis, com edição pelo titular. |
| Eventos e agendas | Exploração de oportunidades, criação e gestão de eventos, agendas, vagas, publicação e moderação. |
| Candidaturas | Seleção de agenda, carta de apresentação opcional, acompanhamento, seleção e desistência. |
| Participação | Registro de presença, monitoria estudantil quando aplicável, avaliações e encerramento. |
| Organizadores | Solicitação de promoção, análise administrativa, vínculos institucionais e designação para eventos. |
| Apadrinhamento | Indicações, solicitações, acompanhamento e conclusão de vínculos conforme elegibilidade. |
| Gamificação | Pontos de experiência (XP), ranking, campanhas de XP e informações de confiabilidade. |
| Certificação | Emissão de certificados elegíveis, geração de PDF e verificação pública. |
| Administração | Filas de validação, moderação de eventos, permissões administrativas e auditoria de operações. |
| Privacidade | Controle de acesso a documentos, solicitações de exclusão reversível e notificações relacionadas aos fluxos existentes. |

A relação acima descreve os recursos implementados, não uma garantia de cobertura de todos os cenários possíveis. Consulte os [contratos técnicos](docs/api.md) e as [limitações da V1](#escopo-e-limitações).

## Perfis de acesso

| Perfil | Responsabilidades |
| --- | --- |
| **Pessoa (voluntário)** | Explorar eventos, configurar preferências, candidatar-se, acompanhar participações e emitir certificados elegíveis. |
| **ONG** | Gerenciar perfil institucional, criar eventos e agendas, selecionar candidatos, acompanhar participações e designar organizadores vinculados. |
| **Organizador** | Pessoa promovida mediante critérios de elegibilidade e aprovação. Pode organizar eventos independentes ou operar eventos institucionais para os quais tenha atribuição vigente. |
| **Administrador** | Executar operações administrativas conforme as permissões atribuídas, como validações e moderação. |
| **Administrador Master** | Administrar as operações reservadas ao nível Master, conforme as regras e controles implementados. |

Pessoa e ONG são identidades distintas. Organizador e administrador são capacidades atribuídas a Pessoas, e não identidades de login independentes.

## Jornada do voluntariado

```mermaid
flowchart TD
    A[Cadastro e validação da Pessoa] --> B[Perfil e preferências]
    B --> C[Explorar eventos]
    O[ONG ou organizador independente] --> P[Criar evento e agendas]
    P --> Q[Moderação e publicação]
    Q --> C
    C --> D[Escolher agenda e enviar candidatura]
    D --> E{Seleção}
    E -->|Selecionado| F[Participar da atividade]
    E -->|Não selecionado| G[Acompanhar resultado]
    F --> H[Presença e monitoria quando aplicável]
    H --> I[Avaliação e encerramento]
    I --> J[XP conforme elegibilidade]
    I --> K[Certificado quando elegível]
    K --> L[Download e verificação pública]
```

As vagas são controladas por agenda. O sistema auxilia a organização do processo, mas a seleção de candidatos é uma decisão humana. A concessão de XP e a emissão de certificados dependem das condições previstas nas regras de negócio.

## Arquitetura

O Ajudae utiliza uma aplicação Laravel integrada. A interface Web é renderizada com Blade e utiliza JavaScript para interações com endpoints Web; a API versionada oferece acesso autenticado por tokens Sanctum. Ambas utilizam as regras e serviços de domínio da aplicação.

```mermaid
flowchart TB
    U[Navegador] -->|HTTPS| W[Interface Web: Blade, Tailwind e JavaScript]
    A[Cliente API] -->|HTTPS / Bearer| R[API REST versionada]
    subgraph L[Aplicação Laravel]
        W --> S[Sessão Web e CSRF]
        R --> T[Sanctum e abilities]
        S --> C[Controllers e Form Requests]
        T --> C
        C --> P[Policies e middleware]
        P --> D[Services e regras de negócio]
        D --> M[Eloquent ORM]
        D --> F[Filesystem / Flysystem]
        D --> PDF[Geração de certificados PDF]
    end
    M --> DB[(MySQL 8.4)]
    F --> B[(Object Storage privado S3)]
```

Os controllers e Form Requests tratam as requisições; policies e middleware delimitam o acesso; services concentram regras e transações; models representam as entidades persistidas. Resources controlam as projeções de dados retornadas pela aplicação.

Consulte a [documentação de arquitetura](docs/arquitetura.md) e os [contratos Web e Bearer](docs/api.md).

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | Blade, HTML, CSS, JavaScript, Tailwind CSS 4 e Vite 8 |
| Backend | PHP 8.4, Laravel 13, Eloquent ORM e Laravel Sanctum 4 |
| Banco de dados | MySQL 8.4 |
| Armazenamento | Laravel Filesystem, Flysystem e Object Storage compatível com S3 |
| Certificados | Dompdf, por meio de `barryvdh/laravel-dompdf` |
| Hospedagem | Railway, Railpack, FrankenPHP e Caddy |
| Qualidade | PHPUnit, testes JavaScript com Node.js e Laravel Pint |
| Desenvolvimento | Composer, npm, Git e GitHub |

### Organização do repositório

```text
app/                 Lógica da aplicação, modelos, serviços e autorização
bootstrap/           Inicialização do Laravel
config/              Configurações da aplicação
database/            Migrations, factories e seeders
docs/                Documentação técnica
public/              Diretório público da aplicação
resources/           Views Blade, estilos e módulos JavaScript
routes/              Rotas Web, API e console
storage/             Arquivos e dados locais do runtime
tests/               Testes automatizados
railpack.json        Configuração de build e execução
```

## Banco de dados

A persistência utiliza um modelo relacional MySQL. As migrations versionadas constituem a referência do schema implementado.

| Indicador da modelagem homologada | Quantidade |
| --- | ---: |
| Migrations | 31 |
| Tabelas, incluindo tabelas técnicas | 48 |
| Colunas | 449 |
| Chaves estrangeiras | 62 |

```mermaid
erDiagram
    ONG o|--o{ EVENTO : organiza
    PESSOA o|--o{ EVENTO : organiza_independentemente
    EVENTO ||--|{ AGENDA : possui
    PESSOA ||--o{ INSCRICAO : realiza
    AGENDA ||--o{ INSCRICAO : recebe
    PESSOA ||--o{ CERTIFICADO : recebe
    EVENTO ||--o{ CERTIFICADO : referencia
    CATEGORIA ||--o{ EVENTO : classifica
```

Diagrama conceitual simplificado das entidades centrais; não substitui o modelo físico completo. O evento possui um responsável conforme sua modalidade e as regras de autorização; as duas relações de organização não significam que ambos os responsáveis sejam obrigatórios.

Consulte as [migrations](database/migrations), a [documentação do banco](docs/banco-de-dados.md) e o [trabalho acadêmico completo](https://drive.google.com/file/d/1IgxY8xI7SLwZbiShbPUqT1LQgXMAUVgn/view?usp=sharing).

## Segurança e privacidade

A aplicação incorpora mecanismos de proteção compatíveis com o escopo da V1:

- Sessões Web com proteção CSRF e autenticação da API por Laravel Sanctum.
- Senhas armazenadas por hash, controle de permissões e autorização por recurso.
- Validação de entradas e limites de arquivos, com tratamento de imagens.
- Documentos privados acessíveis apenas por operações autorizadas; bucket sem acesso anônimo.
- Auditoria de operações administrativas sensíveis.
- Proteção contra candidaturas duplicadas, reenvios de criação de eventos e concessões duplicadas de XP nos fluxos implementados.
- Solicitações de privacidade e exclusão reversível, respeitando o estado da conta.

Esses mecanismos não constituem certificação de conformidade integral com a LGPD. O ambiente acadêmico não deve receber dados reais. A exclusão definitiva e o expurgo automatizado permanecem em simulação nesta versão.

## Instalação local

### Pré-requisitos

- PHP 8.4 com as extensões exigidas pelo Composer, incluindo PDO MySQL, GD e EXIF.
- Composer.
- MySQL 8.4.
- Node.js e npm compatíveis com o lockfile.
- Git.

### Configuração

Clone o repositório e instale as dependências versionadas:

```bash
git clone https://github.com/FelipePietro/ajudae-tcc.git
cd ajudae-tcc
composer install
npm ci
```

Copie `.env.example` para `.env` (`cp .env.example .env` em Bash ou `Copy-Item .env.example .env` em PowerShell). Configure uma instância e um schema MySQL exclusivos de desenvolvimento. Exemplo de variáveis, sem credenciais reais:

```dotenv
APP_ENV=local
APP_URL=http://127.0.0.1:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ajudae_local
DB_USERNAME=seu_usuario_local
DB_PASSWORD=sua_senha_local
AJUDAE_WEB_AUTH=true
AJUDAE_DEMO=false
SESSION_DRIVER=file
DOCUMENT_PRIVATE_DISK=local
IMAGE_STORAGE_DISK=image_local
MAIL_MAILER=array
```

Gere uma chave exclusiva e, após confirmar a identidade do banco local, aplique as migrations:

```bash
php artisan key:generate
php artisan migrate
npm run build
php artisan serve
```

Acesse `http://127.0.0.1:8000` e confira a rota `/up`. Os catálogos e contas necessários aos percursos integrados devem ser inicializados de acordo com a documentação e com as estruturas existentes.

Para o modo visual demonstrativo local, use `AJUDAE_WEB_AUTH=false` e `AJUDAE_DEMO=true`. Esse modo de dados sintéticos não equivale à implantação integrada no Railway.

> [!WARNING]
> Nunca utilize credenciais de hospedagem em testes locais nem execute migrations destrutivas em um banco persistente. Não versione arquivos `.env`.

Leia o [guia completo de instalação](docs/instalacao.md) e a [documentação de implantação](docs/deploy.md).

## Testes e homologação

O desenvolvimento incluiu testes de unidade, integração, interface, validação de permissões, armazenamento e persistência, além de homologação em navegador com dados sintéticos.

Na rodada integrada anterior à publicação final, foram registrados **284 testes PHP integrados, 91 testes do modo demonstrativo e 108 testes JavaScript**, além das verificações de build e estilo. A publicação final teve verificações específicas das correções e dos controles de gestão. Os números representam resultados de rodadas de homologação, não uma execução automática atual deste README.

Na hospedagem acadêmica, foi demonstrada a jornada de evento até presença, monitoria, concessão única de XP e emissão de certificado verificável. Também foram exercitados autenticação, isolamento de documentos privados e uploads no Object Storage.

Para reproduzir as suítes, siga a separação de modos, configurações e bancos descartáveis descrita em [Testes e verificações](docs/testes.md). Exemplos de verificações não destrutivas de build e estilo:

```bash
npm run build
php artisan view:cache
vendor/bin/pint --test
```

Os testes que gravam dados devem ser executados somente após verificar o ambiente e a identidade da instância isolada.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Trabalho acadêmico completo (PDF)](https://drive.google.com/file/d/1IgxY8xI7SLwZbiShbPUqT1LQgXMAUVgn/view?usp=sharing) | Documento escrito do TCC. |
| [Regras de negócio V1](Ajudae_Regras_de_Negocio_V1.md) | Especificação das regras RN001–RN034. |
| [Decisões de produto](docs/decisoes.md) | Interpretações aprovadas e questões em aberto. |
| [Arquitetura](docs/arquitetura.md) | Organização técnica da aplicação. |
| [Banco de dados](docs/banco-de-dados.md) | Modelagem e persistência. |
| [Interface Web e API](docs/api.md) | Referência dos contratos implementados. |
| [Contratos Web](docs/contratos-web.md) | Rotas, entradas, respostas e autorização Web. |
| [Contratos Bearer](docs/contratos-bearer.md) | API autenticada e operações de armazenamento. |
| [Instalação](docs/instalacao.md) | Preparação do ambiente local. |
| [Implantação](docs/deploy.md) | Hospedagem, armazenamento e operação. |
| [Testes](docs/testes.md) | Configuração e execução das suítes de QA. |

## Escopo e limitações

A V1 foi consolidada para fins acadêmicos, com a aplicação Web integrada e homologação em ambiente hospedado. Ela não representa uma operação comercial pronta para receber dados pessoais reais.

A recuperação pública de senha, determinados lembretes automatizados, o diretório de moderação de usuários e a execução definitiva das rotinas de exclusão e expurgo permanecem fora dos fluxos plenamente homologados. O ambiente de demonstração não possui recuperação por backup comprovada nem certificação de capacidade para uma carga específica de usuários.

As decisões e limitações técnicas devem ser interpretadas em conjunto com as [regras de negócio](Ajudae_Regras_de_Negocio_V1.md) e as [decisões de produto](docs/decisoes.md).

## Equipe

Trabalho desenvolvido pelos estudantes do Técnico em Desenvolvimento de Sistemas da **ETEC de Guarulhos**, em 2026:

- Enrico Yoshida de Oliveira
- Felipe Pietro da Costa Luiz
- João Pedro Gomes dos Santos
- Luiz Miguel Leles dos Santos
- Oliver Barbosa Alcântara
- Pedro Henrique Dias Roger

**Orientação:** Prof. Jefferson Riper da Silva e Prof. Pedro Luiz Holuboski Junior.

### Agradecimentos

Agradecemos aos professores da ETEC de Guarulhos pelo acompanhamento e orientação ao longo do desenvolvimento, assim como às pessoas que contribuíram com sugestões, pesquisas e validações do projeto.

---

<div align="center">

**Ajudae — Tecnologia a serviço do voluntariado.**

Projeto acadêmico · ETEC de Guarulhos · 2026

</div>
