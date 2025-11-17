import { FormEvent, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store'
import { register } from './authSlice'
import { Link, useNavigate } from 'react-router-dom'
import ThemeToggle from '../../components/ThemeToggle'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const d = useAppDispatch()
  const nav = useNavigate()
  const status = useAppSelector(s=>s.auth.status)
  const error = useAppSelector(s=>s.auth.error)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const res = await d(register({name, email, password}))
    // @ts-ignore
    if (res?.meta?.requestStatus === 'fulfilled') nav('/login')
  }
  return (
    <div className="auth">
      <div className="auth-card">
        <ThemeToggle />
        <h1>Criar conta</h1>
        <form onSubmit={onSubmit}>
          <input placeholder="Nome" value={name} onChange={e=>setName(e.target.value)} />
          <input placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button disabled={status==='loading'}>{status==='loading'?'Aguarde...':'Registrar'}</button>
        </form>
        {error && <p className="error">{error}</p>}
        <p>Já tem conta? <Link to="/login">Entrar</Link></p>
      </div>
    </div>
  )
}
