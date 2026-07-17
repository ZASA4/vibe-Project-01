# AI-Powered Career Automation Suite

Foundation for a modular suite of career-automation tools: Portfolio UI, CV Optimizer, Job Scraper, Cover Letter Generator, and the main AI Agent.

## Stack

- [Vite](https://vite.dev/) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (Nova preset, Radix primitives, Lucide icons)
- ESLint (`typescript-eslint`, `react-hooks`, `react-refresh`)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build     # type-check and build for production
npm run lint      # run ESLint
npm run preview   # preview the production build
```

## Project structure

```
src/
  components/ui/  shadcn/ui components
  lib/            shared utilities (cn, etc.)
  hooks/          shared React hooks
```

Add new shadcn/ui components with:

```bash
npx shadcn@latest add <component>
```
