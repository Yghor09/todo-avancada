import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../../services/api'

export interface Task {
  _id: string
  title: string
  description?: string
  category?: string
  dueDate?: string
  completed: boolean
  createdAt: string
  updatedAt: string
}
interface Filters {
  category?: string
  from?: string
  to?: string
  completed?: 'true'|'false'|''
}
interface TaskState {
  items: Task[]
  status: 'idle'|'loading'|'failed'
  filters: Filters
}
const initialState: TaskState = { items: [], status: 'idle', filters: { completed: '' } }

export const fetchTasks = createAsyncThunk('tasks/fetch', async (filters: Filters) => {
  const params: any = {}
  if (filters.category) params.category = filters.category
  if (filters.from) params.from = filters.from
  if (filters.to) params.to = filters.to
  if (filters.completed) params.completed = filters.completed
  const res = await api.get('/tasks', { params })
  return res.data as Task[]
})
export const createTask = createAsyncThunk('tasks/create', async (data: Partial<Task>) => {
  const res = await api.post('/tasks', data)
  return res.data as Task
})
export const updateTask = createAsyncThunk('tasks/update', async ({id, data}:{id:string; data: Partial<Task>}) => {
  const res = await api.put(`/tasks/${id}`, data)
  return res.data as Task
})
export const deleteTask = createAsyncThunk('tasks/delete', async (id: string) => {
  await api.delete(`/tasks/${id}`)
  return id
})

const slice = createSlice({
  name: 'tasks', initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Filters>) { state.filters = action.payload }
  },
  extraReducers(builder) {
    builder
      .addCase(fetchTasks.pending, (s)=>{s.status='loading'})
      .addCase(fetchTasks.fulfilled, (s,a)=>{s.status='idle'; s.items=a.payload})
      .addCase(fetchTasks.rejected, (s)=>{s.status='failed'})
      .addCase(createTask.fulfilled, (s,a)=>{s.items.unshift(a.payload)})
      .addCase(updateTask.fulfilled, (s,a)=>{
        const idx = s.items.findIndex(t=>t._id===a.payload._id)
        if (idx>=0) s.items[idx]=a.payload
      })
      .addCase(deleteTask.fulfilled, (s,a)=>{
        s.items = s.items.filter(t=>t._id!==a.payload)
      })
  }
})
export const { setFilters } = slice.actions
export default slice.reducer
