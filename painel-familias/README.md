# Painel da Família — código-fonte

Protótipo de um painel web para as famílias acompanharem a evolução do aluno entre as aulas.
Os dados são fictícios.

## Proposta

- **Problema:** os pais não têm visibilidade clara da evolução do filho entre as aulas.
- **Imersão:** entrevistas com famílias e professores e análise SWOT.
- **Ideação:** mapa mental com os formatos possíveis (relatório semanal, painel web, resumo no WhatsApp).
- **Prototipação:** painel com resumo semanal, testado com famílias.
- **ODS:** 4.1 (educação de qualidade).
- **Ligação com SI:** levantamento de requisitos, modelagem de dados e protótipo.

## Tecnologias

React + TypeScript + Vite, componentes animados da [React Bits](https://reactbits.dev),
animações com [motion](https://motion.dev) e ícones [lucide-react](https://lucide.dev).

## Como rodar

```bash
npm install
npm run dev
```

## Publicar no GitHub Pages

```bash
npm run build
```

Copie o conteúdo de `dist/` (o `index.html` e a pasta `assets/`) para a raiz do repositório.

## Estrutura

- `src/App.tsx` — layout, menu e telas do painel da família
- `src/Projeto.tsx` — resumo semanal e telas do projeto (imersão, ideação, prototipação, requisitos)
- `src/data.ts`, `src/projeto.ts` — dados fictícios
- `src/types.ts` — modelo de dados
- `src/ui.tsx` — cartões de vidro e peças animadas
- `src/rb/` — componentes da React Bits
