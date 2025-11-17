import { FormEvent, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store'
import { login } from './authSlice'
import { Link, useNavigate } from 'react-router-dom'
import ThemeToggle from '../../components/ThemeToggle'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const d = useAppDispatch()
  const nav = useNavigate()
  const status = useAppSelector(s=>s.auth.status)
  const error = useAppSelector(s=>s.auth.error)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const res = await d(login({email, password}))
    // @ts-ignore
    if (res?.meta?.requestStatus === 'fulfilled') nav('/')
  }
  return (
    <div className="auth">
      <div className="auth-card">
        <ThemeToggle />
        <h1>Entrar</h1>
        <form onSubmit={onSubmit}>
          <input placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button disabled={status==='loading'}>{status==='loading'?'Aguarde...':'Entrar'}</button>
        </form>
        {error && <p className="error">{error}</p>}
        <p>Ainda não tem conta? <Link to="/register">Registrar</Link></p>
      </div>
    </div>
  )
}
