import { useState } from 'react'
import LoginPage from './LoginPage'
import PostsPage from './PostsPage'

interface User {
  id: number
  name: string
  email: string
}

function App() {
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)

  function handleLogin(newToken: string, newUser: User) {
    setToken(newToken)
    setUser(newUser)
  }

  function handleLogout() {
    setToken(null)
    setUser(null)
  }

  if (token && user) {
    return <PostsPage token={token} user={user} onLogout={handleLogout} />
  }

  return <LoginPage onLogin={handleLogin} />
}

export default App

