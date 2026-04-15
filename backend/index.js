const express = require('express')
const app = express()
const port = 3000

const userRepository = require('./repositories/userRepository')
const postRepository = require('./repositories/postRepository')

app.use(express.json())

// ──────────────────────────────────────────────
// MIDDLEWARE DE AUTENTICAÇÃO
// ──────────────────────────────────────────────

function authenticate(req, res, next) {
  const authHeader = req.headers['authorization']
  if (!authHeader || !authHeader.startsWith('Bearer '))
    return res.status(401).json({ message: 'Token não fornecido' })

  const token = authHeader.slice(7)
  const user = userRepository.findByToken(token)
  if (!user) return res.status(401).json({ message: 'Token inválido' })

  req.user = user
  next()
}

// ──────────────────────────────────────────────
// USER ROUTES
// ──────────────────────────────────────────────

// GET /users — lista todos os usuários
app.get('/users', (req, res) => {
  const users = userRepository.findAll()
  res.json(users)
})

// GET /users/:id — busca usuário por id
app.get('/users/:id', (req, res) => {
  const user = userRepository.findById(req.params.id)
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' })
  res.json(user)
})

// POST /users/login — autentica e retorna token
app.post('/users/login', (req, res) => {
  const { email, password } = req.body
  if (!email || !password)
    return res.status(400).json({ message: 'Email e senha são obrigatórios' })

  const result = userRepository.login(email, password)
  if (!result) return res.status(401).json({ message: 'Credenciais inválidas' })

  res.json(result)
})

// POST /users/signup — cadastra novo usuário e retorna token
app.post('/users/signup', (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password)
    return res.status(400).json({ message: 'Nome, email e senha são obrigatórios' })

  const result = userRepository.signup(name, email, password)
  if (!result) return res.status(409).json({ message: 'Email já cadastrado' })

  res.status(201).json(result)
})

// ──────────────────────────────────────────────
// POSTS ROUTES
// ──────────────────────────────────────────────

// GET /posts — lista todas as postagens
app.get('/posts', (req, res) => {
  res.json(postRepository.findAll())
})

// GET /posts/:id — busca postagem por id
app.get('/posts/:id', (req, res) => {
  const post = postRepository.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Postagem não encontrada' })
  res.json(post)
})

// POST /posts — cria nova postagem
app.post('/posts', (req, res) => {
  const { title, content, userId } = req.body
  if (!title || !content || !userId)
    return res.status(400).json({ message: 'title, content e userId são obrigatórios' })

  const post = postRepository.create(title, content, userId)
  res.status(201).json(post)
})

// PUT /posts/:id — atualiza postagem (requer token do dono)
app.put('/posts/:id', authenticate, (req, res) => {
  const post = postRepository.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Postagem não encontrada' })
  if (post.userId !== req.user.id)
    return res.status(403).json({ message: 'Sem permissão para editar esta postagem' })

  const { title, content } = req.body
  const updated = postRepository.update(req.params.id, title, content)
  res.json(updated)
})

// DELETE /posts/:id — remove postagem (requer token do dono)
app.delete('/posts/:id', authenticate, (req, res) => {
  const post = postRepository.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Postagem não encontrada' })
  if (post.userId !== req.user.id)
    return res.status(403).json({ message: 'Sem permissão para deletar esta postagem' })

  postRepository.remove(req.params.id)
  res.json({ message: 'Postagem removida com sucesso', post })
})

// ──────────────────────────────────────────────

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
