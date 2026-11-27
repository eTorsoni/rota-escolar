import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import Login from './screens/Login'
import Historico from './screens/Historico'
import CheckIn from './screens/CheckIn'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tela, setTela] = useState('historico') // 'historico' | 'checkin'
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (loading) return <p className="p-6 text-center">Carregando...</p>
  if (!session) return <Login />

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col">
      <header className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
        <h1 className="font-bold">Rota Segura Escolar</h1>
        <button onClick={() => supabase.auth.signOut()} className="text-sm text-red-300">
          Sair
        </button>
      </header>

      <main className="flex-1 p-4">
        {tela === 'historico' ? (
          <Historico refresh={refresh} />
        ) : (
          <CheckIn
            user={session.user}
            onDone={() => {
              setRefresh((r) => r + 1)
              setTela('historico')
            }}
          />
        )}
      </main>

      {/* Navegação na base = Thumb Zone */}
      <nav className="sticky bottom-0 grid grid-cols-2 gap-2 border-t bg-white p-3">
        <button
          onClick={() => setTela('historico')}
          className={`rounded-xl py-3 font-semibold ${tela === 'historico' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}
        >
          Histórico
        </button>
        <button
          onClick={() => setTela('checkin')}
          className={`rounded-xl py-3 font-semibold ${tela === 'checkin' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700'}`}
        >
          Check-in GPS
        </button>
      </nav>
    </div>
  )
}
