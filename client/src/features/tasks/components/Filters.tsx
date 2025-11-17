import { useState } from 'react'

interface Props {
  onChange: (filters: {category?: string; from?: string; to?: string; completed?: 'true'|'false'|''}) => void
}

export default function Filters({ onChange }: Props){
  const [category, setCategory] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [completed, setCompleted] = useState<''|'true'|'false'>('')

  const apply = () => onChange({ category: category||undefined, from: from||undefined, to: to||undefined, completed })

  return (
    <div className="card">
      <h2>Filtros</h2>
      <div className="form grid-2">
        <input placeholder="Categoria" value={category} onChange={e=>setCategory(e.target.value)} />
        <select value={completed} onChange={e=>setCompleted(e.target.value as any)}>
          <option value="">Todas</option>
          <option value="false">Pendentes</option>
          <option value="true">Concluídas</option>
        </select>
        <div>
          <label>De</label>
          <input type="date" value={from} onChange={e=>setFrom(e.target.value)} />
        </div>
        <div>
          <label>Até</label>
          <input type="date" value={to} onChange={e=>setTo(e.target.value)} />
        </div>
        <button onClick={apply}>Aplicar</button>
      </div>
    </div>
  )
}
