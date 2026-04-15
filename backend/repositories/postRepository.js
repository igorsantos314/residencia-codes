const posts = [
  {
    id: 1,
    title: 'Introdução ao Node.js',
    content: 'Node.js é um ambiente de execução JavaScript server-side baseado no V8.',
    userId: 1,
    createdAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 2,
    title: 'REST APIs com Express',
    content: 'Express é um framework minimalista para construir APIs RESTful em Node.js.',
    userId: 1,
    createdAt: '2026-04-05T14:30:00Z',
  },
  {
    id: 3,
    title: 'Dicas de JavaScript moderno',
    content: 'Arrow functions, destructuring e async/await tornaram o JS muito mais legível.',
    userId: 2,
    createdAt: '2026-04-08T09:15:00Z',
  },
  {
    id: 4,
    title: 'Banco de dados com PostgreSQL',
    content: 'PostgreSQL é um dos SGBDs mais robustos e completos do mercado open source.',
    userId: 3,
    createdAt: '2026-04-10T16:45:00Z',
  },
]

let nextId = posts.length + 1

function findAll() {
  return posts
}

function findById(id) {
  return posts.find((p) => p.id === Number(id)) || null
}

function create(title, content, userId) {
  const newPost = {
    id: nextId++,
    title,
    content,
    userId: Number(userId),
    createdAt: new Date().toISOString(),
  }
  posts.push(newPost)
  return newPost
}

function update(id, title, content) {
  const post = posts.find((p) => p.id === Number(id))
  if (!post) return null
  if (title !== undefined) post.title = title
  if (content !== undefined) post.content = content
  return post
}

function remove(id) {
  const index = posts.findIndex((p) => p.id === Number(id))
  if (index === -1) return null
  const [removed] = posts.splice(index, 1)
  return removed
}

module.exports = { findAll, findById, create, update, remove }
