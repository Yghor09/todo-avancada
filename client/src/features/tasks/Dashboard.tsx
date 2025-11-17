import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store'
import { fetchTasks, setFilters } from './tasksSlice'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Filters from './components/Filters'
import ThemeToggle from '../../components/ThemeToggle'
import { logout } from '../auth/authSlice'

export default function Dashboard() {
  const d = useAppDispatch()
  const filters = useAppSelector(s=>s.tasks.filters)

  useEffect(()=>{
    d(fetchTasks(filters))
  }, [filters, d])

  return (
    <div className="container">
      <header className="topbar">
        <h1>To-Do Avançada</h1>
        <div className="actions">
          <ThemeToggle />
          <button className="outline" onClick={()=>d(logout())}>Sair</button>
        </div>
      </header>
      <section className="grid">
        <div className="left">
          <TaskForm />
        </div>
        <div className="right">
          <Filters onChange={(f)=>d(setFilters(f))} />
          <TaskList />
        </div>
      </section>
    </div>
  )
}
