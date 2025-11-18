# Organização Solidária — Projeto Final

## Descrição Geral
Este projeto apresenta uma Single Page Application (SPA) responsiva, acessível e otimizada para produção, desenvolvida utilizando HTML semântico, CSS modularizado, JavaScript nativo, templates dinâmicos, sistema de rotas com hash e um formulário acessível com validação. O site inclui três seções principais: Início, Projetos e Cadastro de Voluntário.

## Estrutura do Projeto
/
|– index.html  
|– projeto.html  
|– cadastro.html  
|– css/  
|   |– design-system.css  
|   |– design-system.min.css  
|   |– style.css  
|   |– style.min.css  
|– js/  
|   |– pages.js  
|   |– pages.min.js  
|   |– router.js  
|   |– router.min.js  
|   |– form.js  
|   |– form.min.js  
|– img/ (versões otimizadas .webp)  
|– dist/ (arquivos minificados opcionais para produção)  

## Tecnologias Utilizadas
HTML5  
CSS3 (Design System, Responsividade, Media Queries, Modo Escuro Automático)  
JavaScript (IIFE, módulos, SPA, sistema de rotas)  
WCAG 2.1 (Acessibilidade)  
Git e GitHub (Fluxo GitFlow)

## Funcionalidades
- Sistema de rotas (hash router)
- SPA com renderização dinâmica
- Formulário com validação em tempo real
- Modal acessível
- Notificação flutuante
- Navegação por teclado
- Modo escuro automático (prefers-color-scheme)
- Layout responsivo para todas as telas
- Menu hamburguer funcional
- Conversão e otimização de imagens (WebP)
- Minificação de CSS, JS e HTML

## Acessibilidade
Atende aos requisitos WCAG 2.1:
- Navegação por teclado
- Foco visível nos links
- Estrutura semântica com header, nav, main, section, article, footer
- aria-label, role, aria-live, aria-modal
- Modal focado automaticamente
- Imagens com alt descritivo

## Otimização para Produção
- CSS minificado (style.min.css e design-system.min.css)
- JavaScript minificado (router.min.js, pages.min.js, form.min.js)
- HTML minificado (index.min.html, projeto.min.html, cadastro.min.html)
- Imagens convertidas para WebP com compressão
- Remoção de comentários e espaços desnecessários
- Organização em pastas de produção (dist/)

## Controle de Versão (GitFlow)
main: versão final  
develop: ambiente de desenvolvimento  
feature/acessibilidade  
feature/minificacao  
feature/layout  
feature/formulario  

Commits semânticos:
feat, fix, style, refactor, docs, chore

Criação de release:
v1.0.0 — versão final entregue

## Como Executar
1. Abra a pasta do projeto  
2. Inicie qualquer servidor local (extensão Live Server ou http-server)  
3. Acesse index.html  

## Créditos
Projeto desenvolvido para entrega acadêmica seguindo os requisitos fornecidos pelo professor.

  
