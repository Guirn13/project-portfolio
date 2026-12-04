# Portfólio Técnico — guirn.com.br

Portfólio pessoal e vitrine de estudos de caso técnicos desenvolvido em **React + TypeScript**, apresentando projetos de destaque, decisões arquiteturais e artigos em Markdown.

🔗 **Demo em produção:** [guirn.com.br](https://guirn.com.br)

---

## Problema e Solução

**Problema:** Listas genéricas de links para repositórios não comunicam rapidamente as decisões técnicas, os desafios resolvidos nem o nível de engenharia por trás de cada projeto.

**Solução:** Uma aplicação web rápida e estruturada com **arquitetura baseada em features**, apresentando **estudos de caso completos** (contexto, decisões técnicas, desafios e resultados) e artigos técnicos em Markdown, com deploy contínuo na Vercel.

---

## Stack e Arquitetura

### Tecnologias
- **React 19** + **TypeScript**
- **Vite** (build e HMR)
- **Chakra UI v3** (design system e responsividade)
- **TanStack Router** (roteamento tipado)
- **Vercel** (hospedagem e deploy contínuo)

### Estrutura (Feature-Based)
```text
project-portfolio/
├── src/
│   ├── core/            # Layout global, providers, assets e configuração do router
│   ├── features/
│   │   ├── home/        # Página inicial e apresentação do perfil
│   │   ├── About/       # Trajetória e foco técnico
│   │   ├── project/     # Estudos de caso técnicos dos projetos em destaque
│   │   └── blog/        # Artigos técnicos renderizados em Markdown
│   └── shared/          # Componentes reutilizáveis (Card, etc.)
├── vercel.json          # Rewrite SPA na Vercel
└── package.json
```

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js 20+ (recomendado Node 24)

### Instalação e Execução
```bash
git clone https://github.com/Guirn13/project-portfolio.git
cd project-portfolio
npm install
npm run dev
```

*(O projeto não exige variáveis de ambiente para execução local.)*

### Validação e Build de Produção
```bash
npm run lint
npm run build
```

---

## Demonstração

Acesse ao vivo em **[guirn.com.br](https://guirn.com.br)**.

---

## Autor

**Guilherme Neves** — [GitHub](https://github.com/Guirn13) • [Portfólio](https://guirn.com.br) • [LinkedIn](https://www.linkedin.com/in/guilherme-neves-868090231/)
