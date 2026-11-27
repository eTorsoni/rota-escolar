import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [modoCadastro, setModoCadastro] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function enviar() {
    setBusy(true)
    setMsg('')
    const fn = modoCadastro ? supabase.auth.signUp : supabase.auth.signInWithPassword
    const { error } = await fn.call(supabase.auth, { email, password: senha })
    if (error) setMsg(error.message)
    else if (modoCadastro) setMsg('Cadastro feito! Se o Supabase pedir, confirme o e-mail.')
    setBusy(false)
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-extrabold">Rota Segura Escolar</h1>
      <p className="text-sm text-slate-500">
        {modoCadastro ? 'Crie sua conta de responsável/motorista' : 'Entre na sua conta'}
      </p>

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="rounded-xl border p-3"
      />
      <input
        type="password"
        placeholder="Senha (mín. 6 caracteres)"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        className="rounded-xl border p-3"
      />

      {msg && <p className="text-sm text-red-600">{msg}</p>}

      <button
        onClick={enviar}
        disabled={busy}
        className="rounded-xl bg-red-600 py-3 font-bold text-white disabled:opacity-50"
      >
        {busy ? 'Aguarde...' : modoCadastro ? 'Cadastrar' : 'Entrar'}
      </button>
      <button onClick={() => setModoCadastro(!modoCadastro)} className="text-sm text-slate-600 underline">
        {modoCadastro ? 'Já tenho conta' : 'Criar conta'}
      </button>
    </div>
  )
}
