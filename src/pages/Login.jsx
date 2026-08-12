import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/ui/Button.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const result = login(form.email, form.password)
    if (result.ok) navigate(from, { replace: true })
    else setError(result.error)
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-noir px-5 py-16">
      <div className="w-full max-w-md border border-cream/10 bg-noir-soft p-8 md:p-10">
        <h1 className="font-display text-3xl text-cream">Welcome back</h1>
        <p className="mt-2 font-sans text-sm text-cream/50">Sign in to your Speed up account.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Field label="Email" name="email" type="email" value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <Field label="Password" name="password" type="password" value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />

          {error && <p className="font-sans text-xs text-red-400">{error}</p>}

          <Button as="button" type="submit" className="w-full">Sign in</Button>
        </form>

        <div className="mt-6 rounded border border-gold/20 bg-gold/5 p-3 font-sans text-[11px] leading-relaxed text-cream/50">
          <span className="text-gold">Demo accounts</span> · Admin: admin@speedup.com / admin ·
          Client: client@speedup.com / client
        </div>

        <p className="mt-6 text-center font-sans text-sm text-cream/50">
          No account?{' '}
          <Link to="/register" className="text-gold hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  )
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block font-sans text-[11px] uppercase tracking-luxe text-cream/40">
        {label}
      </label>
      <input
        required
        {...props}
        className="mt-1.5 w-full border border-cream/15 bg-noir px-3 py-2.5 font-sans text-sm text-cream focus:border-gold focus:outline-none"
      />
    </div>
  )
}
