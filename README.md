<div align="center">

# 🚌 Rota Segura Escolar

**Mais tranquilidade no embarque e desembarque dos alunos.**

MVP híbrido para registrar cada etapa da rota escolar com horário, localização GPS e notificação no celular.

[📲 Baixar APK para Android](https://github.com/eTorsoni/rota-escolar/raw/refs/heads/main/rota-segura-escolar.apk) · [Ver código no GitHub](https://github.com/eTorsoni/rota-escolar)

</div>

---

## Sobre o projeto

O **Rota Segura Escolar** conecta uma necessidade cotidiana a recursos móveis: responsáveis e motoristas podem registrar quando um aluno embarca ou desembarca, guardar a localização do evento e consultar o histórico depois.

O projeto foi desenvolvido como MVP acadêmico de aplicativo híbrido. A interface funciona em Android com **React, Vite e Capacitor**, enquanto **Supabase Auth** cuida das contas e o banco PostgreSQL armazena os registros com políticas de segurança por usuário.

## Funcionalidades

- Cadastro e login com e-mail e senha; novas contas entram direto no aplicativo.
- Check-in de embarque ou desembarque com nome do aluno, data, horário e coordenadas GPS.
- Notificação local após o registro.
- Histórico pessoal com link para abrir o ponto no mapa.
- Edição e exclusão de registros próprios.
- Row Level Security (RLS) no Supabase para separar os dados de cada conta.

## Capturas do aplicativo

| Cadastro e acesso | Check-in GPS |
|:---:|:---:|
| <img src="docs/screenshots/login-cadastro.jpeg" width="300" alt="Tela de login e cadastro do Rota Segura Escolar"> | <img src="docs/screenshots/checkin-gps.jpeg" width="300" alt="Tela para registrar embarque ou desembarque com GPS"> |

| Permissão de notificação | Histórico de registros |
|:---:|:---:|
| <img src="docs/screenshots/permissao-notificacao.jpeg" width="300" alt="Solicitação de permissão para enviar notificações"> | <img src="docs/screenshots/historico.jpeg" width="300" alt="Histórico com aluno, evento, horário e localização no mapa"> |

| Notificação de embarque |
|:---:|
| <img src="docs/screenshots/notificacao-enviada.jpeg" width="300" alt="Notificação local informando que o aluno embarcou"> |

## Como funciona

1. O responsável ou motorista cria uma conta e entra no app.
2. Na tela **Check-in GPS**, informa o aluno e escolhe **Embarque** ou **Desembarque**.
3. O aplicativo pede acesso à localização e registra o evento no Supabase.
4. Uma notificação local confirma o registro; o evento aparece no **Histórico**, com opção de abrir o mapa, editar ou excluir.

## Tecnologias

- **Interface:** React, Vite e Tailwind CSS
- **Aplicativo híbrido:** Capacitor 6
- **Autenticação e banco:** Supabase Auth e PostgreSQL
- **Recursos nativos:** `@capacitor/geolocation` e `@capacitor/local-notifications`

## Executar localmente

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com as credenciais públicas do projeto.
3. Execute `supabase/schema.sql` no SQL Editor do Supabase. O schema cria `checkins_transporte` e ativa políticas RLS para os registros de cada usuário.
4. Inicie a interface web:

   ```bash
   npm run dev
   ```

Não publique `.env` nem chaves administrativas. A chave anon usada no app é pública; as políticas RLS protegem o acesso aos dados.

## Android

O APK de demonstração está disponível em **[Baixar Rota Segura Escolar](https://github.com/eTorsoni/rota-escolar/raw/refs/heads/main/rota-segura-escolar.apk)**.

Para gerar o projeto Android localmente, com Android Studio e SDK configurados:

```bash
npx cap add android
npm run cap:sync
npm run cap:android
```

Na primeira execução, permita o acesso à localização e às notificações para usar o check-in e os alertas.

---

<div align="center">

**Projeto acadêmico · MVP Aluno 04 · Mobile II**

</div>