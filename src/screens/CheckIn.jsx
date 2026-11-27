import { useState } from 'react'
import { Geolocation } from '@capacitor/geolocation'
import { LocalNotifications } from '@capacitor/local-notifications'
import { supabase } from '../lib/supabase'

export default function CheckIn({ user, onDone }) {
  const [aluno, setAluno] = useState('')
  const [evento, setEvento] = useState('embarque')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function registrar() {
    if (!aluno.trim()) return setMsg('Informe o nome do aluno.')
    setBusy(true)
    setMsg('Obtendo localização...')

    try {
      // 1) Hardware nativo: GPS
      await Geolocation.requestPermissions().catch(() => {})
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 15000 })
      const { latitude, longitude } = pos.coords

      // 2) Supabase: CREATE
      const { error } = await supabase.from('checkins_transporte').insert({
        user_id: user.id,
        aluno_nome: aluno.trim(),
        evento,
        latitude,
        longitude,
      })
      if (error) throw error

      // 3) Hardware nativo: Notificação local
      const perm = await LocalNotifications.requestPermissions()
      if (perm.display === 'granted') {
        await LocalNotifications.schedule({
          notifications: [
            {
              id: Math.floor(Date.now() % 2147483647),
              title: evento === 'embarque' ? 'Aluno embarcou 🚌' : 'Aluno desembarcou 🏫',
              body: `${aluno.trim()} às ${new Date().toLocaleTimeString('pt-BR')}`,
              schedule: { at: new Date(Date.now() + 1000) },
            },
          ],
        })
      }

      setAluno('')
      onDone()
    } catch (e) {
      setMsg(e.message || 'Erro ao registrar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold">Check-in com GPS + Alerta</h2>

      <input
        placeholder="Nome do aluno"
        value={aluno}
        onChange={(e) => setAluno(e.target.value)}
        className="w-full rounded-xl border p-3"
      />

      <div className="grid grid-cols-2 gap-2">
        {['embarque', 'desembarque'].map((ev) => (
          <button
            key={ev}
            onClick={() => setEvento(ev)}
            className={`rounded-xl py-3 font-semibold capitalize ${
              evento === ev ? 'bg-slate-900 text-white' : 'bg-slate-100'
            }`}
          >
            {ev}
          </button>
        ))}
      </div>

      {msg && <p className="text-sm text-slate-600">{msg}</p>}

      <button
        onClick={registrar}
        disabled={busy}
        className="w-full rounded-2xl bg-red-600 py-4 text-lg font-bold text-white disabled:opacity-50"
      >
        {busy ? 'Registrando...' : 'Registrar agora'}
      </button>
    </section>
  )
}
