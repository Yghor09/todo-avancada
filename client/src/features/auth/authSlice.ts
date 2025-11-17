import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

interface User { id: string; name: string; email: string }
interface AuthState {
  user: User | null
  token: string | null
  status: 'idle'|'loading'|'failed'
  error?: string
}
const initialState: AuthState = {
  user: null, token: localStorage.getItem('token'), status: 'idle'
}

export const login = createAsyncThunk('auth/login', async (data: { email: string; password: string }) => {
  const res = await api.post('/auth/login', data)
  return res.data as { token: string; user: User }
})
export const register = createAsyncThunk('auth/register', async (data: { name: string; email: string; password: string }) => {
  const res = await api.post('/auth/register', data)
  return res.data as { id: string; name: string; email: string }
})

const slice = createSlice({
  name: 'auth', initialState,
  reducers: {
    logout(state) {
      state.user = null; state.token = null
      localStorage.removeItem('token')
    },
    setToken(state, action) {
      state.token = action.payload
      localStorage.setItem('token', action.payload)
    }
  },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (s)=>{s.status='loading'})
      .addCase(login.fulfilled, (s,a)=>{
        s.status='idle'; s.user=a.payload.user; s.token=a.payload.token
        localStorage.setItem('token', a.payload.token)
      })
      .addCase(login.rejected, (s, a:any)=>{s.status='failed'; s.error=a.error?.message})
      .addCase(register.pending, (s)=>{s.status='loading'})
      .addCase(register.fulfilled, (s)=>{s.status='idle'})
      .addCase(register.rejected, (s, a:any)=>{s.status='failed'; s.error=a.error?.message})
  }
})

export const { logout, setToken } = slice.actions
export default slice.reducer
