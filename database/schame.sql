-- =============================================================
-- Schema de exemplo baseado nas entidades do projeto
-- Compatível com PostgreSQL / MySQL
-- =============================================================

-- -------------------------------------------------------------
-- Tabela de usuários
-- -------------------------------------------------------------
CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100)        NOT NULL,
  email      VARCHAR(150)        NOT NULL UNIQUE,
  password   VARCHAR(255)        NOT NULL,  -- hash bcrypt em produção
  token      VARCHAR(255)        UNIQUE,    -- token de sessão simples
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- -------------------------------------------------------------
-- Tabela de postagens
-- -------------------------------------------------------------
CREATE TABLE posts (
  id         SERIAL PRIMARY KEY,
  title      VARCHAR(200)        NOT NULL,
  content    TEXT                NOT NULL,
  user_id    INT                 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  CONSTRAINT fk_posts_user
    FOREIGN KEY (user_id)
    REFERENCES users (id)
    ON DELETE CASCADE
);

-- -------------------------------------------------------------
-- Índices para consultas frequentes
-- -------------------------------------------------------------
CREATE INDEX idx_posts_user_id  ON posts (user_id);
CREATE INDEX idx_users_email    ON users (email);

-- -------------------------------------------------------------
-- Dados de seed (equivalentes ao mock em memória)
-- -------------------------------------------------------------
INSERT INTO users (name, email, password, token) VALUES
  ('Alice Silva',  'alice@email.com', 'hash_da_senha_alice', 'token-alice-abc123'),
  ('Bruno Souza',  'bruno@email.com', 'hash_da_senha_bruno', 'token-bruno-def456'),
  ('Carla Mendes', 'carla@email.com', 'hash_da_senha_carla', 'token-carla-ghi789');

INSERT INTO posts (title, content, user_id) VALUES
  ('Introdução ao Node.js',
   'Node.js é um ambiente de execução JavaScript server-side baseado no V8.',
   1),
  ('REST APIs com Express',
   'Express é um framework minimalista para construir APIs RESTful em Node.js.',
   1),
  ('Dicas de JavaScript moderno',
   'Arrow functions, destructuring e async/await tornaram o JS muito mais legível.',
   2),
  ('Banco de dados com PostgreSQL',
   'PostgreSQL é um dos SGBDs mais robustos e completos do mercado open source.',
   3);
