const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
const SECRET = 'super-secret-key';

// BUG: jwt.verify sem especificar algoritmos aceitos
// Vulnerável ao Algorithm Confusion Attack com alg:'none'
function verificarToken(token) {
  try {
    // BUG: sem { algorithms: ['HS256'] } — aceita alg:'none'!
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

app.post('/login', (req, res) => {
  if (req.body.email !== 'admin@ex.com') {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }
  const token = jwt.sign(
    { userId: 1, role: 'admin' }, SECRET,
    { expiresIn: '1h', algorithm: 'HS256' }
  );
  res.json({ token });
});

app.get('/admin/dados', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  const payload = verificarToken(token);
  if (!payload) return res.status(401).json({ erro: 'Token inválido' });
  if (payload.role !== 'admin') return res.status(403).json({ erro: 'Sem permissão' });
  res.json({ dadosSecretos: 'Informações confidenciais...', userId: payload.userId });
});

app.listen(3000);
