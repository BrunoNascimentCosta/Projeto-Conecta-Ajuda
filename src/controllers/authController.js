const pool = require('../config/db');
const jwt = require('jsonwebtoken');

const authController = {
  registrar: async (req, res) => {
    const { nome, email, senha } = req.body;
    try {
      const resultado = await pool.query(
        "INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3) RETURNING id, nome, email",
        [nome, email, senha]
      );
      res.status(201).json(resultado.rows[0]);
    } catch (err) {
      console.log(err)
      res.status(500).json({ erro: "Erro ao registrar usuário" });
    }
  },

  login: async (req, res) => {
    const { email, senha } = req.body;
    try {
      const usuario = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
      
      
      if (usuario.rows.length === 0 || usuario.rows[0].senha !== senha) {
        return res.status(401).json({ mensagem: "Credenciais inválidas" });
      }

      const token = jwt.sign({ id: usuario.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      res.status(500).json({ erro: "Erro no login" });
    }
  }
  
};

module.exports = authController;
