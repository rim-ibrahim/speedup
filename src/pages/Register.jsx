import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/ui/Button.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const result = register(form)
    if (result.ok) navigate('/', { replace: true })
    else setError(result.error)
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-noir px-5 py-16">
      <div className="w-full max-w-md border border-cream/10 bg-noir-soft p-8 md:p-10">
        <h1 className="font-display text-3xl text-cream">Join Speed up</h1>
        <p className="mt-2 font-sans text-sm text-cream/50">
          Create an account to track orders and verified passports.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Field label="Full name" name="name" type="text" value={form.name} onChange={update} />
          <Field label="Email" name="email" type="email" value={form.email} onChange={update} />
          <Field label="Password" name="password" type="password" value={form.password} onChange={update} />

          {error && <p className="font-sans text-xs text-red-400">{error}</p>}

          <Button as="button" type="submit" className="w-full">Create account</Button>
        </form>

        <p className="mt-6 text-center font-sans text-sm text-cream/50">
          Already a member?{' '}
          <Link to="/login" className="text-gold hover:underline">Sign in</Link>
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
