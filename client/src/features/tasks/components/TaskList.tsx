import { useAppDispatch, useAppSelector } from '../../../store'
import { deleteTask, updateTask } from '../tasksSlice'

export default function TaskList(){
  const items = useAppSelector(s=>s.tasks.items)
  const d = useAppDispatch()
  if (!items.length) return <div className="card"><p>Sem tarefas</p></div>
  return (
    <div className="card">
      <h2>Tarefas</h2>
      <ul className="tasks">
        {items.map(t => (
          <li key={t._id} className={t.completed ? 'done' : ''}>
            <div className="row">
              <div>
                <strong>{t.title}</strong>
                {t.category && <span className="badge">{t.category}</span>}
              </div>
              <div className="row">
                <button onClick={()=>d(updateTask({id:t._id, data:{ completed: !t.completed }}))}>
                  {t.completed? 'Reabrir' : 'Concluir'}
                </button>
                <button className="danger" onClick={()=>d(deleteTask(t._id))}>Excluir</button>
              </div>
            </div>
            {t.description && <p>{t.description}</p>}
            {t.dueDate && <small>Prazo: {new Date(t.dueDate).toLocaleDateString()}</small>}
          </li>
        ))}
      </ul>
    </div>
  )
}
