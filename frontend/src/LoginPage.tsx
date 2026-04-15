import { useState, type FormEvent } from 'react'

interface User {
  id: number
  name: string
  email: string
}

interface Props {
  onLogin: (token: string, user: User) => void
}

export default function LoginPage({ onLogin }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Erro ao fazer login')
        return
      }

      onLogin(data.token, data.user)
    } catch {
      setError('Não foi possível conectar ao servidor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>Entrar</h1>
        <p style={styles.subtitle}>Acesse sua conta para ver as postagens</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label} htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label} htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={styles.input}
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p style={styles.hint}>
          Use: <code>alice@email.com</code> / <code>123456</code>
        </p>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '32px 20px',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '40px 32px',
    textAlign: 'left',
    background: 'var(--bg)',
  },
  title: {
    fontSize: '32px',
    letterSpacing: '-0.5px',
    margin: '0 0 8px',
    color: 'var(--text-h)',
  },
  subtitle: {
    color: 'var(--text)',
    margin: '0 0 32px',
    fontSize: '16px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--text-h)',
  },
  input: {
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--code-bg)',
    color: 'var(--text-h)',
    fontSize: '16px',
    outline: 'none',
    fontFamily: 'var(--sans)',
  },
  button: {
    marginTop: '4px',
    padding: '11px',
    borderRadius: '8px',
    border: '2px solid transparent',
    background: 'var(--accent)',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    fontFamily: 'var(--sans)',
  },
  error: {
    margin: 0,
    padding: '10px 14px',
    borderRadius: '8px',
    background: 'rgba(239,68,68,0.1)',
    color: '#ef4444',
    fontSize: '14px',
    border: '1px solid rgba(239,68,68,0.3)',
  },
  hint: {
    marginTop: '24px',
    fontSize: '13px',
    color: 'var(--text)',
    textAlign: 'center',
  },
}
