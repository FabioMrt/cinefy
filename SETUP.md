# 🔧 Configuração da API TMDB

Para usar a integração real com a API do The Movie Database (TMDB), siga estes passos:

## 1. Obter Chaves da API TMDB

1. **Criar Conta**: Acesse [https://www.themoviedb.org/](https://www.themoviedb.org/) e crie uma conta
2. **Solicitar API**: Vá em **Configurações** → **API** → **Criar** → **Developer**
3. **Preencher Formulário**: Complete as informações sobre o uso da API
4. **Obter Tokens**: Após aprovação, você receberá:
   - **API Key (v3 auth)**: `your_api_key_here`
   - **Read Access Token (v4 auth)**: `eyJhbGciOiJIUzI1NiJ9.your_token_here`

## 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com:

```bash
# .env
TMDB_READ_ACCESS_TOKEN=eyJhbGciOiJIUzI1NiJ9.your_token_here
TMDB_API_KEY=your_api_key_here
NODE_ENV=development
```

⚠️ **IMPORTANTE**: 
- **NUNCA** commite o arquivo `.env` 
- O token é sensível e deve ser mantido em segredo
- Use apenas o `Read Access Token` (v4) que é mais seguro

## 3. Configuração de Imagens (Já configurado)

O projeto já está configurado para carregar imagens da TMDB no `next.config.ts`:

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/t/p/**',
      },
    ],
  },
};
```

## 4. Testar a Integração

```bash
# Instalar dependências (se necessário)
npm install

# Executar em desenvolvimento
npm run dev

# Verificar se os dados estão sendo carregados
# Acesse: http://localhost:3000
```

## 5. Funcionalidades Disponíveis

✅ **Home Page**:
- Filmes populares
- Lançamentos
- Top rated

✅ **Página de Filme** (`/movie/[id]`):
- Detalhes completos
- Elenco principal
- Galeria de imagens

✅ **Página de Ator** (`/actor/[id]`):
- Biografia completa
- Filmes relacionados

✅ **Busca** (futura implementação):
- Buscar filmes
- Buscar atores

## 6. Limitações da API

- **Rate Limit**: 40 requisições por 10 segundos
- **Quota**: 1,000,000 requisições por mês
- **Idioma**: Configurado para `pt-BR`
- **Imagens**: Servidas via CDN do TMDB

## 7. Exemplo de Uso

```typescript
import { getPopularMovies, getMovieDetails } from '@/lib/tmdb';

// Buscar filmes populares
const movies = await getPopularMovies();

// Buscar detalhes de um filme
const movie = await getMovieDetails(123);
```

## 8. Troubleshooting

**Erro 401 Unauthorized**:
- Verifique se o `TMDB_READ_ACCESS_TOKEN` está correto
- Confirme se o token não expirou

**Erro 404 Not Found**:
- Verifique se o ID do filme/ator existe
- Teste com IDs conhecidos (ex: 550 para Fight Club)

**Dados em inglês**:
- A API está configurada para `pt-BR`
- Alguns conteúdos podem não ter tradução

**Rate Limit Exceeded**:
- Implemente cache ou throttling
- Use server-side rendering para reduzir requisições

**Erro de Imagem (hostname not configured)**:
- ✅ Já configurado no `next.config.ts`
- Se ainda houver erro, reinicie o servidor (`npm run dev`)
- Verifique se o `next.config.ts` está correto
