# Dashboard · Filmes

Painel responsivo da UC15 para organizar filmes, acompanhar a biblioteca e consultar dados do Studio Ghibli.

**Site no ar:** https://rodrigodashboard.netlify.app/

![Página principal do dashboard de Filmes em 1280 px](docs/screenshot.png)

## Funcionalidades

- cadastrar, editar e excluir filmes, com validação e confirmação antes de excluir
- manter os dados no navegador com `localStorage`
- navegar pelo catálogo e pela lista pessoal, pesquisar e filtrar filmes
- acompanhar o resumo da biblioteca e o filme em destaque no painel principal
- consultar a duração dos filmes no gráfico **Minutos por filme**, disponível no menu lateral
- consultar os filmes do Studio Ghibli no painel **Filmes do Studio Ghibli**, também disponível no menu lateral
- restaurar os filmes iniciais com confirmação
- usar o painel em celular, tablet e desktop, com navegação por teclado e foco visível

## Tecnologias

- React 19 e Vite
- React Router
- Tailwind CSS 4
- Context API e `localStorage`
- Oxlint e Prettier
- GitHub e Netlify

## Como rodar no seu computador

Pré-requisito: uma versão do Node.js compatível com o Vite 8.

```powershell
git clone https://github.com/RodrigoGenevro/my-dashboard.git
Set-Location my-dashboard
npm install
Copy-Item .env.example .env
npm run dev
```

Abra o endereço que o terminal mostrar (normalmente `http://localhost:5173`).

| Comando           | O que faz                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | inicia o servidor de desenvolvimento |
| `npm run build`   | gera a versão de produção em `dist/` |
| `npm run preview` | abre localmente a versão de produção |
| `npm run lint`    | verifica o código com Oxlint         |
| `npm run format`  | formata os arquivos com Prettier     |

## Variável de ambiente

| Variável       | Para que serve                | Exemplo                              |
| -------------- | ----------------------------- | ------------------------------------ |
| `VITE_API_URL` | endereço da Studio Ghibli API | `https://ghibliapi.vercel.app/films` |

O arquivo `.env` é local e não deve ser enviado ao GitHub. No Netlify, configure
`VITE_API_URL` nos contextos de produção e Deploy Previews. As variáveis com
prefixo `VITE_` ficam visíveis no JavaScript do site; não coloque senhas ou
chaves secretas nelas.

## Autor

Rodrigo · [GitHub](https://github.com/RodrigoGenevro) · UC15 · Senac · 2026
