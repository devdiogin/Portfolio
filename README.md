# Portfólio de Diogenes Cassimiro

Portfólio profissional de Diogenes Cassimiro, desenvolvedor Backend Java com experiência em sistemas corporativos, APIs REST, integração de sistemas, CI/CD e DevOps.

[Portfólio em produção](https://portfolio.diogin.com.br/)

## Objetivo

Apresentar a trajetória profissional, os projetos e as competências técnicas em um só lugar, com acesso aos canais de contato e ao currículo.

## Tecnologias e funcionalidades

O site usa React, JavaScript, Vite, CSS com Tailwind CSS, ícones Lucide e a fonte JetBrains Mono. A análise estática é feita com Oxlint.

- Navegação por âncoras com suporte a teclado e layout responsivo.
- Experiências profissionais, projetos em destaque e stack tecnológica.
- Formação acadêmica e certificações exibidas quando há registros cadastrados.
- Contato por LinkedIn, GitHub e e-mail, com download do currículo em PDF quando configurado.
- Metadados de compartilhamento, dados estruturados e sitemap.

## Estrutura de diretórios

```text
portfolio/
├── index.html              # HTML de entrada e metadados
├── public/                 # Favicon, currículo e arquivos públicos de SEO
├── src/
│   ├── components/         # Componentes das seções e ícones
│   ├── data/               # Perfil, experiências, projetos, stack e formação
│   ├── hooks/              # Utilitários React
│   ├── pages/              # Composição da página principal
│   ├── index.css           # Estilos globais
│   └── main.jsx            # Inicialização do React
└── vite.config.js          # Configuração do Vite
```

## Execução local

É necessário ter Node.js 22.12 ou superior e npm. Na raiz do repositório, instale as dependências e inicie o Vite.

```bash
npm ci
npm run dev
```

Abra o endereço local informado pelo Vite.

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Executa a análise estática com Oxlint. |
| `npm run build` | Gera os arquivos de produção em `dist/`. |
| `npm run preview` | Serve o build localmente para conferência. |

## Como atualizar o conteúdo

| Conteúdo | Onde editar |
| --- | --- |
| Perfil profissional | Nome e título profissional em [`src/data/profile.js`](src/data/profile.js). O texto de apresentação fica em [`src/components/About.jsx`](src/components/About.jsx). |
| Experiências | Cargos, empresas, períodos e responsabilidades em [`src/data/experiences.js`](src/data/experiences.js), na ordem de exibição. |
| Projetos | Descrições, diferenciais, tecnologias, links e destaques em [`src/data/projects.js`](src/data/projects.js). |
| Stack tecnológica | Categorias e tecnologias em [`src/data/technologies.js`](src/data/technologies.js). |
| Formação acadêmica | Adicione um registro na categoria `Formação acadêmica` ou `Formação complementar` em [`src/data/education.js`](src/data/education.js). |
| Certificações | Use a categoria `Certificação profissional` no mesmo arquivo de formação. Preencha `credentialUrl` quando houver um certificado público. |
| Currículo | Substitua `public/curriculo.pdf` pelo PDF público e configure `resumePath` como `curriculo.pdf` em [`src/data/profile.js`](src/data/profile.js). |
| Contato | Atualize `linkedinUrl`, `githubUrl` e `email` em [`src/data/profile.js`](src/data/profile.js). Campos sem valor ficam fora da seção de contato. |

## SEO e indexação

- [`index.html`](index.html) contém o título, a descrição, a URL canônica, os metadados Open Graph e Twitter Cards e o JSON-LD com os tipos `Person` e `WebSite`. Ao atualizar a identidade ou os links profissionais, revise também esses dados.
- [`public/robots.txt`](public/robots.txt) permite o rastreamento e indica o [`public/sitemap.xml`](public/sitemap.xml). O sitemap contém a página inicial canônica. As âncoras correspondem a seções dessa mesma página.
- [`public/og-image.png`](public/og-image.png) é a imagem pública de compartilhamento, com 1200 × 630 px. Se a substituir, mantenha a URL e atualize os metadados se as dimensões ou o texto alternativo mudarem.

O HTML servido disponibiliza os metadados e o JSON-LD desde a primeira resposta. O conteúdo das seções é montado no navegador pelo React. O Google pode executar JavaScript durante a renderização, mas a descoberta desse conteúdo depende dessa etapa e pode levar mais tempo. Rastreadores que não executam JavaScript têm acesso aos metadados iniciais e podem não ler as seções. A indexação e a atualização das prévias dependem dos serviços que rastreiam o site. [Documentação do Google Search Central sobre SEO e JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## Autor

**Diogenes Cassimiro** · [LinkedIn](https://www.linkedin.com/in/dev-cassimiro/) · [GitHub](https://github.com/devdiogin/)
