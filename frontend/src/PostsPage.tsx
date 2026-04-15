import { useEffect, useState } from 'react'

interface Post {
  id: number
  title: string
  content: string
  userId: number
  createdAt: string
}

interface User {
  id: number
  name: string
  email: string
}

interface Props {
  token: string
  user: User
  onLogout: () => void
}

export default function PostsPage({ token, user, onLogout }: Props) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    fetch('/api/posts', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(() => setError('Não foi possível carregar as postagens'))
      .finally(() => setLoading(false))
  }, [token])

  function openModal(post: Post) {
    setSelectedPost(post)
    setEditTitle(post.title)
    setEditContent(post.content)
    setSaveError('')
    setSaveSuccess(false)
  }

  function closeModal() {
    setSelectedPost(null)
    setSaveError('')
    setSaveSuccess(false)
  }

  async function handleSave() {
    if (!selectedPost) return
    setSaving(true)
    setSaveError('')
    setSaveSuccess(false)

    try {
      const res = await fetch(`/api/posts/${selectedPost.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: editTitle, content: editContent }),
      })

      const data = await res.json()

      if (!res.ok) {
        setSaveError(data.message || 'Erro ao salvar')
        return
      }

      setPosts((prev) =>
        prev.map((p) => (p.id === data.id ? data : p))
      )
      setSelectedPost(data)
      setSaveSuccess(true)
    } catch {
      setSaveError('Não foi possível conectar ao servidor')
    } finally {
      setSaving(false)
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <header style={styles.header}>
        <span style={styles.greeting}>Olá, <strong>{user.name}</strong></span>
        <button onClick={onLogout} style={styles.logoutBtn}>Sair</button>
      </header>

      <main style={styles.main}>
        <h1 style={styles.title}>Postagens</h1>

        {loading && <p style={styles.status}>Carregando...</p>}
        {error && <p style={styles.errorMsg}>{error}</p>}

        {!loading && !error && posts.length === 0 && (
          <p style={styles.status}>Nenhuma postagem encontrada.</p>
        )}

        <div style={styles.grid}>
          {posts.map((post) => (
            <article
              key={post.id}
              style={styles.card}
              onClick={() => openModal(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openModal(post)}
            >
              <div style={styles.cardMeta}>
                <span style={styles.userId}>Usuário #{post.userId}</span>
                <span style={styles.date}>{formatDate(post.createdAt)}</span>
              </div>
              <h2 style={styles.cardTitle}>{post.title}</h2>
              <p style={styles.cardContent}>{post.content}</p>
            </article>
          ))}
        </div>
      </main>

      {/* Modal */}
      {selectedPost && (
        <div style={styles.overlay} onClick={closeModal}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <span style={styles.userId}>Usuário #{selectedPost.userId}</span>
              <button onClick={closeModal} style={styles.closeBtn} aria-label="Fechar">✕</button>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Título</label>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Conteúdo</label>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={5}
                style={{ ...styles.input, resize: 'vertical' }}
              />
            </div>

            {saveError && (
              <p style={styles.errorMsg}>{saveError}</p>
            )}
            {saveSuccess && (
              <p style={styles.successMsg}>Postagem atualizada com sucesso!</p>
            )}

            <div style={styles.modalFooter}>
              <button onClick={closeModal} style={styles.cancelBtn}>Cancelar</button>
              <button onClick={handleSave} disabled={saving} style={styles.saveBtn}>
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 32px',
    borderBottom: '1px solid var(--border)',
  },
  greeting: {
    fontSize: '16px',
    color: 'var(--text)',
  },
  logoutBtn: {
    padding: '6px 16px',
    borderRadius: '6px',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-h)',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: 'var(--sans)',
    transition: 'box-shadow 0.2s',
  },
  main: {
    padding: '40px 32px',
    textAlign: 'left',
  },
  title: {
    fontSize: '40px',
    letterSpacing: '-1px',
    margin: '0 0 32px',
    color: 'var(--text-h)',
  },
  status: {
    color: 'var(--text)',
    textAlign: 'center',
    padding: '40px 0',
  },
  errorMsg: {
    color: '#ef4444',
    padding: '12px 16px',
    borderRadius: '8px',
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.3)',
    margin: '0 0 16px',
  },
  successMsg: {
    color: '#22c55e',
    padding: '12px 16px',
    borderRadius: '8px',
    background: 'rgba(34,197,94,0.1)',
    border: '1px solid rgba(34,197,94,0.3)',
    margin: '0 0 16px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  card: {
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'box-shadow 0.2s',
    background: 'var(--bg)',
  },
  cardMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  userId: {
    fontSize: '12px',
    fontWeight: 600,
    padding: '2px 8px',
    borderRadius: '20px',
    background: 'var(--accent-bg)',
    color: 'var(--accent)',
  },
  date: {
    fontSize: '12px',
    color: 'var(--text)',
  },
  cardTitle: {
    fontSize: '18px',
    letterSpacing: '-0.2px',
    margin: '0 0 10px',
    color: 'var(--text-h)',
  },
  cardContent: {
    fontSize: '15px',
    lineHeight: '150%',
    color: 'var(--text)',
    margin: 0,
  },
  // Modal
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: '20px',
  },
  modal: {
    background: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: '16px',
    padding: '32px',
    width: '100%',
    maxWidth: '520px',
    boxShadow: 'rgba(0,0,0,0.25) 0 20px 40px',
    textAlign: 'left',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: 'var(--text)',
    padding: '4px 8px',
    borderRadius: '6px',
    fontFamily: 'var(--sans)',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '16px',
  },
  label: {
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--text-h)',
  },
  input: {
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--code-bg)',
    color: 'var(--text-h)',
    fontSize: '15px',
    fontFamily: 'var(--sans)',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '8px',
  },
  cancelBtn: {
    padding: '9px 20px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-h)',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: 'var(--sans)',
  },
  saveBtn: {
    padding: '9px 20px',
    borderRadius: '8px',
    border: 'none',
    background: 'var(--accent)',
    color: '#fff',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--sans)',
  },
}
