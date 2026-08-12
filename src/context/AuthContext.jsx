import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const AuthContext = createContext(null)

// Seeded demo accounts (mock auth only — NO real security).
// Replace with JWT-backed /api/auth calls when the backend lands.
const SEED_USERS = [
  { name: 'Speed up Admin', email: 'admin@speedup.com', password: 'admin', role: 'admin' },
  { name: 'Guest Client', email: 'client@speedup.com', password: 'client', role: 'user' },
]

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('speedup.users', SEED_USERS)
  const [user, setUser] = useLocalStorage('speedup.session', null)

  function login(email, password) {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (!found) {
      return { ok: false, error: 'Invalid email or password.' }
    }
    const { password: _pw, ...safe } = found
    setUser(safe)
    return { ok: true, user: safe }
  }

  function register({ name, email, password }) {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with that email already exists.' }
    }
    const newUser = { name, email, password, role: 'user' }
    setUsers((prev) => [...prev, newUser])
    const { password: _pw, ...safe } = newUser
    setUser(safe)
    return { ok: true, user: safe }
  }

  function logout() {
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
