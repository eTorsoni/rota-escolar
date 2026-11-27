# Rota Segura Escolar — mvp-aluno04-rota-escolar

MVP híbrido para registrar embarques e desembarques de alunos em transporte escolar, com localização GPS e notificação local para apoiar a comunicação com responsáveis.

## Escopo do MVP

- Cadastro e login de responsáveis/motoristas com Supabase Auth.
- Registro de embarque ou desembarque com nome do aluno e coordenadas GPS.
- Histórico dos registros do usuário autenticado, com link para visualizar o local no mapa e opção de exclusão.
- Notificação local após um registro bem-sucedido.
- Proteção dos registros por Row Level Security (RLS), isolando cada usuário.

## Telas e fluxo

1. **Login/Cadastro** — autenticação por e-mail e senha.
2. **Histórico** — listagem dos check-ins e exclusão de registros próprios.
3. **Check-in GPS** — seleção de embarque/desembarque, nome do aluno, captura da localização e alerta local.

## Tecnologias

React, Vite, Tailwind CSS, Capacitor, Supabase Auth e Database, `@capacitor/geolocation` e `@capacitor/local-notifications`.

## Configuração

1. Instale as dependências: `npm install`.
2. Copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os dados do seu projeto Supabase.
3. No Supabase, abra **SQL Editor**, execute o conteúdo de `supabase/schema.sql` e confirme que RLS está habilitada na tabela `checkins_transporte`.
4. Inicie o app web com `npm run dev`.

Nunca publique `.env` ou chaves privadas. A chave anon/publica do Supabase é usada no cliente e depende das políticas RLS para restringir o acesso.

## Android

Com o Android Studio e o SDK configurados:

```bash
npx cap add android
npm run cap:sync
npm run cap:android
```

Verifique as permissões de localização e notificações no manifesto Android e teste a solicitação de permissões no dispositivo. O GPS e notificações nativas não são validados apenas pelo navegador.

## Repositório

Nome sugerido: `mvp-aluno04-rota-escolar`. Configure o repositório remoto GitHub após autenticar o GitHub CLI (`gh auth login`) ou adicionar o remoto fornecido pela sua conta.
