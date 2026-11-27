import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [modoCadastro, setModoCadastro] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function enviar(event) {
    event.preventDefault()
    setMsg('')

    if (!email.trim() || !senha) {
      setMsg('Informe seu e-mail e sua senha.')
      return
    }

    setBusy(true)
    try {
      const { data, error } = modoCadastro
        ? await supabase.auth.signUp({ email: email.trim(), password: senha })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password: senha })

      if (error) throw error

      if (modoCadastro && !data.session) {
        setMsg('O Supabase ainda está exigindo confirmação por e-mail. Tente novamente mais tarde.')
      }
      // Quando o cadastro retorna uma sessão, App.jsx abre o histórico automaticamente.
    } catch (error) {
      setMsg(error.message || 'Não foi possível entrar. Tente novamente.')
    } finally {
      setBusy(false)
    }
  }

  function alternarModo() {
    setModoCadastro((atual) => !atual)
    setMsg('')
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold">Rota Segura Escolar</h1>
        <p className="text-sm text-slate-500">
          {modoCadastro ? 'Crie sua conta para começar' : 'Entre na sua conta'}
        </p>
      </div>

      <form onSubmit={enviar} className="space-y-4">
        <label className="block space-y-1 text-sm font-medium">
          <span>E-mail</span>
          <input
            type="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border bg-white p-3"
            required
          />
        </label>

        <label className="block space-y-1 text-sm font-medium">
          <span>Senha</span>
          <input
            type="password"
            autoComplete={modoCadastro ? 'new-password' : 'current-password'}
            placeholder="Mínimo de 6 caracteres"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            className="w-full rounded-xl border bg-white p-3"
            minLength={6}
            required
          />
        </label>

        {msg && <p role="alert" className="text-sm text-red-600">{msg}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-red-600 py-3 font-bold text-white disabled:opacity-50"
        >
          {busy ? 'Aguarde...' : modoCadastro ? 'Criar conta' : 'Entrar'}
        </button>
      </form>

      <button
        type="button"
        onClick={alternarModo}
        disabled={busy}
        className="text-sm text-slate-600 underline disabled:opacity-50"
      >
        {modoCadastro ? 'Já tenho conta' : 'Criar conta'}
      </button>
    </main>
  )
}