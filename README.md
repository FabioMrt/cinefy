# CineFY 🎬

Aplicação web para explorar filmes e atores, construída com Next.js e integração futura com a API do The Movie Database (TMDB).

## ✨ Funcionalidades Implementadas

- **🏠 Home Page**: Grid responsivo com filmes de lançamento, populares e bem avaliados (dados reais da API TMDB)
- **🎭 Página do Filme**: Layout detalhado com hero section, informações completas, elenco real e galeria de imagens
- **👤 Página do Ator**: Perfil completo com biografia, dados reais e filmografia
- **🎨 Tema Escuro**: Interface moderna com gradientes da marca e tipografia Poppins
- **📱 Design Responsivo**: Layout mobile-first com grids adaptativos
- **⚡ Performance**: Loading states, Suspense, Error Boundaries e cache automático do Next.js
- **🔌 API Integration**: Integração completa com TMDB API v3 e v4

## 🛠️ Tecnologias

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Biome** (linting e formatação)
- **Phosphor Icons**
- **Framer Motion** (animações futuras)

## 🚀 Como executar

### 1. Configurar API TMDB (Obrigatório)

1. **Criar conta**: Acesse [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. **Obter chaves**: Vá em Configurações > API > Criar > Developer
3. **Configurar ambiente**: Crie um arquivo `.env` na raiz:

```bash
# .env
TMDB_READ_ACCESS_TOKEN=eyJhbGciOiJIUzI1NiJ9.seu_token_aqui
```

⚠️ **Importante**: Use o **Read Access Token (v4)**, não a API Key v3.

### 2. Executar a aplicação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Construir para produção
npm run build

# Iniciar em produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) para ver a aplicação.

📖 Para mais detalhes sobre configuração, veja [SETUP.md](./SETUP.md).

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout global com Poppins e Header
│   ├── page.tsx            # Home com grid de filmes
│   ├── movie/[id]/page.tsx # Página dinâmica de filme
│   └── actor/[id]/page.tsx # Página dinâmica de ator
├── components/
│   ├── Header.tsx          # Header global com logo gradiente
│   ├── Logo.tsx            # Logo CineFY com gradiente
│   ├── MovieCard.tsx       # Card de filme reutilizável
│   ├── Badge.tsx           # Componente para gêneros/tags
│   ├── RatingStars.tsx     # Avaliação com estrelas
│   ├── Skeleton.tsx        # Loading states
│   ├── Section.tsx         # Container de seção
│   └── SectionHeader.tsx   # Cabeçalho de seção
├── lib/
│   ├── utils.ts            # Utilitários (cn function)
│   └── tmdb.ts             # Stubs para integração TMDB
└── public/placeholders/
    ├── poster.svg          # Placeholder para posters
    └── profile.svg         # Placeholder para perfis
```

## 🎨 Design System

- **Fonte**: Poppins (400, 500, 600)
- **Tema**: Escuro (#0b0b0f)
- **Gradiente da marca**: Violeta (#8b5cf6 → #a855f7 → #c084fc)
- **Texto primário**: #fafafa
- **Texto secundário**: #9ca3af

## 🔮 Próximos Passos

1. **Busca Global**: Implementar busca por filmes e atores (funções já criadas)
2. **Navegação no Elenco**: Links clicáveis do elenco para páginas de atores
3. **Autenticação**: Sistema de usuários e favoritos
4. **Animações**: Micro-interações com Framer Motion
5. **PWA**: Transformar em Progressive Web App
6. **Cache Avançado**: Implementar SWR ou React Query para otimização
7. **Infinite Scroll**: Paginação infinita nas listagens

## 📝 Notas Técnicas

- ✅ **Estrutura e layout base** implementados
- ✅ **Header global** presente em todas as páginas
- ✅ **Rotas dinâmicas** `/movie/[id]` e `/actor/[id]` funcionais
- ✅ **Componentes UI reutilizáveis** criados
- ✅ **Tema escuro e Poppins** aplicados globalmente
- ✅ **Build sem erros** e linting configurado com Biome
- ✅ **Integração TMDB** implementada e funcional
- ✅ **Error Handling** completo com boundaries e fallbacks
- ✅ **Loading States** com Skeleton components e Suspense
- ✅ **Performance** otimizada com Server Components e caching

## 🎯 Critérios de Aceite

- [x] Projeto builda e roda sem erros
- [x] Header visível em todas as páginas com logo gradiente
- [x] Home renderiza grid de cards com placeholders
- [x] Rotas dinâmicas existem e renderizam layouts
- [x] Poppins aplicada globalmente
- [x] Tema escuro ativo
- [x] Biome configurado (sem ESLint/Prettier)
- [x] Tailwind estendido (sem reinicialização)