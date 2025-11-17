import { FormEvent, useState } from 'react'
import { useAppDispatch } from '../../../store'
import { createTask } from '../tasksSlice'

export default function TaskForm(){
  const d = useAppDispatch()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    await d(createTask({ title, description, category, dueDate }))
    setTitle(''); setDescription(''); setCategory(''); setDueDate('')
  }

  return (
    <div className="card">
      <h2>Nova Tarefa</h2>
      <form onSubmit={onSubmit} className="form">
        <input placeholder="Título*" value={title} onChange={e=>setTitle(e.target.value)} required/>
        <textarea placeholder="Descrição" value={description} onChange={e=>setDescription(e.target.value)} />
        <input placeholder="Categoria" value={category} onChange={e=>setCategory(e.target.value)} />
        <label>Prazo</label>
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button type="submit">Adicionar</button>
      </form>
    </div>
  )
}
