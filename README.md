# Atividade 1 de Tópicos Especiais em Programação, 8a Fase:

Este repositório é um pequeno projeto em React + TypeScript criado com Vite para demonstrar componentes e hooks básicos.

## O que é um componente (component)?
Um componente é uma unidade reutilizável de UI que encapsula markup, estilos e comportamento. Neste projeto os componentes principais são:

- `Card` — componente de container reutilizável que recebe título e conteúdo. Implementação: [src/components/Card.tsx](src/components/Card.tsx). Uso: usado várias vezes em [src/App.tsx](src/App.tsx) para agrupar exemplos.
  - Exportado como [`Card`](src/components/Card.tsx).
  - Internamente usa o hook de contexto de tema: [`useTheme`](src/context/ThemeContext.tsx) para adaptar cores.
  - Recebe por parâmetro (props:)
      1. ``children:`` conteúdo interno do card (qualquer JSX).
      2. ``title:`` texto do título exibido no topo do card.
      3. ``headingLevel:`` define qual tag de título será usada (h1..h6). Padrão é "h3".
      4.  O Card também consome o tema via useTheme() internamente para ajustar cores.
         
- `Typography` — componente leve para renderizar elementos de título (`h1`..`h6`) com estilos padrão. Implementação: [src/components/Typography.tsx](src/components/Typography.tsx).
  - Exportado como [`Typography`](src/components/Typography.tsx).
  - Aceita prop `variant` para escolher a tag (`h1`..`h6`) e `style`/`className` para personalizações rápidas.
  - Recebe por parâmetro (props):
      1. ``variant:`` determina a tag HTML (h1..h6) e aplica estilos padrão.
      2. ``children:`` texto ou elementos dentro do título.
      3. ``style:`` estilos inline adicionais (fundem-se com os estilos padrão).
      4. ``className:`` classe CSS adicional.

Exemplo de onde são usados: as chamadas a [`Card`](src/components/Card.tsx) e [`Typography`](src/components/Typography.tsx) estão em [src/App.tsx](src/App.tsx).

## O que é um hook?
Hooks são funções do React que permitem usar estado e outros recursos do React em componentes funcionais. Vantagens:
- Evitam classes e facilitam a organização do estado e efeitos colaterais.
- Permitem compartilhar lógica entre componentes (via hooks customizados).
- Tornam o código mais previsível e testável.

Hooks usados neste projeto (em [src/App.tsx](src/App.tsx) e [src/context/ThemeContext.tsx](src/context/ThemeContext.tsx)):

- useReducer
  - Onde: em [`App`](src/App.tsx) para gerenciar um contador.
  - O que faz: substitui state complexo; aqui o reducer `counterReducer` (em [`src/App.tsx`](src/App.tsx)) recebe ações (`increment`, `decrement`, `reset`) e retorna novo estado.
  - Benefício: lógica de atualização centralizada e previsível.

- useRef
  - Onde: em [`App`](src/App.tsx) para referenciar o input (`inputRef`).
  - O que faz: mantém referência mutável a um elemento DOM para focar o input sem causar re-render.
  - Benefício: acesso direto ao DOM sem mexer no fluxo de renderização.

- useMemo
  - Onde: em [`App`](src/App.tsx) para calcular `doubleValue` (dobro do contador).
  - O que faz: memoiza um valor calculado e só recalcula quando dependências mudam.
  - Benefício: evita recomputações desnecessárias em renderizações.

- useCallback
  - Onde: em [`App`](src/App.tsx) para criar `focusInput` memorizado.
  - O que faz: retorna função memorizada para manter identidade estável entre renders.
  - Benefício: útil quando a função é passada para filhos ou usada em dependências de outros hooks.

- useContext (via hook customizado `useTheme`)
  - Onde: [`useTheme`](src/context/ThemeContext.tsx) é usado em [`App`](src/App.tsx) e em [`Card`](src/components/Card.tsx).
  - Implementação: [`ThemeProvider`](src/context/ThemeContext.tsx) fornece `{ theme, toggleTheme }` para toda a árvore.
  - O que faz: compartilhamento de estado global (tema) sem prop-drilling.
  - Benefício: facilita acesso a valores globais (ex.: tema) em qualquer componente.

## Executar localmente
Instale dependências e rode o servidor de desenvolvimento:

yarn
```java
yarn set version 4.9.2
yarn
yarn dev
```
