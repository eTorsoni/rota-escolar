import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Historico({ refresh }) {
  const [itens, setItens] = useState([])
  const [erro, setErro] = useState('')
  const [editando, setEditando] = useState(null)
  const [busy, setBusy] = useState(false)

  async function carregar() {
    const { data, error } = await supabase
      .from('checkins_transporte')
      .select('*')
      .order('registrado_em', { ascending: false })
    if (error) setErro(error.message)
    else {
      setErro('')
      setItens(data)
    }
  }

  async function excluir(id) {
    setErro('')
    const { error } = await supabase.from('checkins_transporte').delete().eq('id', id)
    if (error) setErro(error.message)
    else carregar()
  }

  async function salvarEdicao() {
    if (!editando.aluno_nome.trim()) {
      setErro('Informe o nome do aluno.')
      return
    }
    setBusy(true)
    setErro('')
    const { error } = await supabase
      .from('checkins_transporte')
      .update({ aluno_nome: editando.aluno_nome.trim(), evento: editando.evento })
      .eq('id', editando.id)
    if (error) setErro(error.message)
    else {
      setEditando(null)
      await carregar()
    }
    setBusy(false)
  }

  useEffect(() => {
    carregar()
  }, [refresh])

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold">Histórico de embarques</h2>
      {erro && <p role="alert" className="text-sm text-red-600">{erro}</p>}
      {itens.length === 0 && <p className="text-slate-500">Nenhum check-in ainda.</p>}

      {itens.map((c) => (
        <article key={c.id} className="rounded-xl border bg-white p-3 shadow-sm">
          {editando?.id === c.id ? (
            <div className="space-y-2">
              <input
                aria-label="Nome do aluno"
                value={editando.aluno_nome}
                onChange={(e) => setEditando({ ...editando, aluno_nome: e.target.value })}
                className="w-full rounded-lg border p-2"
              />
              <select
                aria-label="Evento"
                value={editando.evento}
                onChange={(e) => setEditando({ ...editando, evento: e.target.value })}
                className="w-full rounded-lg border p-2"
              >
                <option value="embarque">Embarque</option>
                <option value="desembarque">Desembarque</option>
              </select>
              <div className="flex gap-3 text-sm">
                <button disabled={busy} onClick={salvarEdicao} className="font-semibold text-blue-700">Salvar</button>
                <button disabled={busy} onClick={() => setEditando(null)} className="text-slate-600">Cancelar</button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <strong>{c.aluno_nome}</strong>
                <span
                  className={`rounded px-2 py-0.5 text-xs font-bold ${
                    c.evento === 'embarque' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {c.evento}
                </span>
              </div>
              <p className="text-xs text-slate-500">{new Date(c.registrado_em).toLocaleString('pt-BR')}</p>
              {c.latitude != null && (
                <a
                  className="text-xs text-blue-600 underline"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://www.google.com/maps?q=${c.latitude},${c.longitude}`}
                >
                  Ver no mapa ({c.latitude.toFixed(5)}, {c.longitude.toFixed(5)})
                </a>
              )}
              <div className="mt-2 flex gap-4 text-xs">
                <button onClick={() => setEditando({ id: c.id, aluno_nome: c.aluno_nome, evento: c.evento })} className="text-blue-700">
                  Editar
                </button>
                <button onClick={() => excluir(c.id)} className="text-red-600">Excluir</button>
              </div>
            </>
          )}
        </article>
      ))}
    </section>
  )
}