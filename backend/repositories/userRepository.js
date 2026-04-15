const users = [
  {
    id: 1,
    name: 'Alice Silva',
    email: 'alice@email.com',
    password: '123456',
    token: 'token-alice-abc123',
  },
  {
    id: 2,
    name: 'Bruno Souza',
    email: 'bruno@email.com',
    password: 'senha123',
    token: 'token-bruno-def456',
  },
  {
    id: 3,
    name: 'Carla Mendes',
    email: 'carla@email.com',
    password: 'carla321',
    token: 'token-carla-ghi789',
  },
]

let nextId = users.length + 1

function findAll() {
  return users.map(({ password, ...rest }) => rest)
}

function findById(id) {
  const user = users.find((u) => u.id === Number(id))
  if (!user) return null
  const { password, ...rest } = user
  return rest
}

function login(email, password) {
  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) return null
  return { token: user.token, user: { id: user.id, name: user.name, email: user.email } }
}

function signup(name, email, password) {
  const exists = users.find((u) => u.email === email)
  if (exists) return null

  const token = `token-${name.split(' ')[0].toLowerCase()}-${Math.random().toString(36).slice(2, 10)}`
  const newUser = { id: nextId++, name, email, password, token }
  users.push(newUser)

  return { token: newUser.token, user: { id: newUser.id, name: newUser.name, email: newUser.email } }
}

function findByToken(token) {
  const user = users.find((u) => u.token === token)
  if (!user) return null
  const { password, ...rest } = user
  return rest
}

module.exports = { findAll, findById, login, signup, findByToken }
