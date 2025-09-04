


Leia **todo o repositório** antes de agir. O arquivo **`.env` já existe** (não exibir, não commitar).  
**Não** remova código útil existente; se precisar refatorar, explique as mudanças no diff/PR.

---

## Contexto do Projeto
- O projeto **já existe** com estrutura inicial de **Next.js (App Router)**.
- **Tailwind CSS já está instalado e configurado por padrão** – não reinicializar, apenas **estender** se necessário.
- O projeto utiliza **Biome** (arquivo `biome.json`) no lugar de ESLint/Prettier. **Manter e respeitar o Biome** (não adicionar ESLint/Prettier).
- Nesta etapa **não faremos requisições reais** à API do TMDB; apenas **estrutura**, **layout**, **componentes** e **placeholders**.
- Tema: **escuro**, **fonte Poppins**, **textos brancos/cinzas claros**.
- Nome e identidade: **CineFY**.

---

## Objetivo desta Entrega
Implementar a **estrutura e o layout base** do app de filmes **CineFY**, com:
1) **Header global** presente em todas as páginas.
2) **Home** com grid de “lançamentos” (placeholders).
3) **Rotas dinâmicas** estruturadas sem fetch: `/movie/[id]` e `/actor/[id]`.
4) Componentes de UI reutilizáveis (cards, badges, rating, skeleton).
5) Arquivos utilitários/base para futura integração com **TMDB** (apenas stubs/comentários).

> Observação: Ajuste os caminhos/nomes **sem quebrar** a estrutura existente. Se já houver pastas equivalentes, **reutilize**.

---

## Especificações de UI/UX

### 1) Header Global
- Componente `Header` **incluído no layout raiz** para aparecer em todas as páginas.
- Esquerda: **logo “CineFY”** (texto) com **degradê** (gradiente horizontal).  
  Use utilitárias Tailwind (ex.: `bg-gradient-to-r ... bg-clip-text text-transparent`).
- Direita: texto **"The Move DB"** (exatamente com essa grafia) alinhado à direita do header.
- Estilo: tema escuro, altura fixa, responsivo; pode usar **sticky** + **backdrop-blur** leve.

### 2) Home (`/`)
- Seções preparadas para **últimos filmes lançados** (apenas layout/placeholder).
- Componente **`MovieCard`** com: pôster (placeholder), título, ano e sinopse curta (clamp 2–3 linhas).
- Componentes auxiliares:
  - `Section` e `SectionHeader` para nomear blocos (ex.: “Lançamentos”);
  - `RatingStars` (valor estático por enquanto);
  - `Skeleton` para estados de carregamento.
- Grid responsivo mobile‑first.

### 3) Páginas Dinâmicas (estrutura, sem fetch)
- **`/movie/[id]`**:
  - `Hero` com banner/placeholder, título, ano, chips de gêneros (`Badge`) e sinopse placeholder.
  - Slots/áreas reservadas para “Elenco” e “Galeria” (em branco por enquanto).
- **`/actor/[id]`**:
  - Avatar/placeholder do ator, nome, bio placeholder.
  - Seção “Filmes em destaque” (placeholders).
- Reutilizar `Badge`, `RatingStars` e um `InfoRow` simples para metadados (duração, país, etc. — estáticos).

### 4) Tema & Tipografia
- Aplicar **Poppins** via `next/font/google` (pesos 400/500/600) no layout raiz.
- **Tema escuro** global (ex.: bg `#0b0b0f` ou semelhante).
- Texto principal claro: `#fafafa`/`#e5e7eb`; secundário: `#9ca3af`.
- Cor de destaque pode derivar do gradiente do logo.

---

## Arquitetura e Organização
- **Next.js App Router** com **TypeScript**.
- **Tailwind** já instalado; **NÃO** rodar `npx tailwindcss init` novamente.  
  Caso precise, **apenas estenda** `tailwind.config`:
  - Paleta de gradiente da marca (ex.: `brandStart`, `brandMid`, `brandEnd`).
  - `darkMode: 'class'` (mesmo com app escuro por padrão, útil para futuro toggle).
  - `container` com padding e breakpoints consistentes.
- **Biome**: respeitar formatação/padrões do `biome.json` já existente; não adicionar ESLint/Prettier.

### Sugestão de Pastas/Arquivos (ajuste ao que já existe)
> **Não duplicar** estruturas existentes; se houver conflito, **aproveite** o que já tem.

```
/app
  /(site)
    layout.tsx            // aplica Poppins, tema escuro e Header global
    page.tsx              // Home com grid de lançamentos (placeholders)
    /movie
      [id]
        page.tsx          // Hero + detalhes estáticos + áreas reservadas
    /actor
      [id]
        page.tsx          // Perfil ator + destaque de filmes (placeholders)
/components
  Header.tsx
  Logo.tsx
  Section.tsx
  SectionHeader.tsx
  MovieCard.tsx
  Badge.tsx
  RatingStars.tsx
  Skeleton.tsx
/lib
  tmdb.ts                 // stubs: BASE_URL, endpoints (comentados), tipos TODO
  utils.ts
/public/placeholders
  poster.svg
  profile.svg
/styles
  globals.css             // já existente; garantir bg escuro + tipografia
biome.json                // já existente (manter)
.env                      // já existe (NÃO exibir)
```

---

## Regras Técnicas
- **Nenhum fetch real** ao TMDB nesta etapa.  
  Em `lib/tmdb.ts`, deixar **stubs/comentários** (ex.: `TMDB_BASE_URL`, 
`type Movie = {/* TODO */}`) e **lembrar**: não expor `TMDB_API_KEY` no client.
- Acessibilidade básica: `alt` em imagens, semântica de headings, landmarks.
- Responsividade mobile‑first; componentes com `rounded`, `shadow` leve, `transition` suave.
- Manter os imports com caminhos consistentes; evitar aliasar sem necessidade.

---

## Critérios de Aceite
- Projeto **builda e roda** sem erros (`pnpm dev`/`npm run dev`).  
- `Header` visível em **todas** as páginas, com **CineFY** (gradiente à esquerda) e **“The Move DB”** à direita.
- **Home** renderiza um **grid** de cards com placeholders.
- Rotas **`/movie/[id]`** e **`/actor/[id]`** existem e renderizam **layout** com placeholders (sem fetch).
- **Poppins** aplicada globalmente; **tema escuro** ativo.
- Nenhuma instalação de ESLint/Prettier; **Biome** permanece como padrão.
- Tailwind não é reinicializado; apenas **estendido** quando necessário.

---

## Passos de Implementação (Checklist)
1. Garantir Poppins via `next/font/google` no `layout.tsx` e aplicar nas tags raiz.
2. Criar `Header` (sticky, bg escuro, blur suave) com `Logo` gradiente e texto “The Move DB” à direita.
3. Implementar Home com `Section` + `SectionHeader` + grid de `MovieCard` (placeholders, `Skeleton` disponível).
4. Implementar páginas `/movie/[id]` e `/actor/[id]` com estrutura/hero, usando `Badge`, `RatingStars` (valor estático) e placeholders.
5. Criar `lib/tmdb.ts` apenas com **stubs/comentários** e notas sobre segurança de `TMDB_API_KEY`.
6. Garantir `globals.css` com tema escuro, tipografia e tokens simples de cor.
7. Ajustar/estender `tailwind.config` **se necessário** (sem reinicializar).

---

## Entregáveis
- Arquivos criados/alterados conforme a organização acima.
- Pequena descrição no final do diff/PR listando o que foi feito e por quê.
- Nenhuma dependência desnecessária adicionada.
