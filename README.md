# Meu Dashboard

Projeto da UC15 (Senac · Turma 6570): dashboard em React + Vite, publicado no Netlify.

Tema: Filmes

Site: https://rodrigodashboard.netlify.app/

## Variável da API

Copie `.env.example` para `.env` antes de iniciar o projeto:

```powershell
Copy-Item .env.example .env
```

O endereço público da API é lido de `VITE_API_URL`. Reinicie o Vite depois de
alterar `.env`. No Netlify, configure a mesma variável para produção, deploy
previews e branch deploys; uma nova configuração só vale após um novo deploy.
Variáveis `VITE_` ficam visíveis no JavaScript do site e não devem conter
segredos.
