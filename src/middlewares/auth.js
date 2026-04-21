const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.header('Authorization');
  
  if (!authHeader) return res.status(401).json({ mensagem: "Acesso negado" });

  
  const partes = authHeader.split(' ');
  
  
  if (partes.length !== 2) return res.status(401).json({ mensagem: "Erro no formato do token" });

  const token = partes[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded; 
    next();
  } catch (err) {
   
    res.status(401).json({ mensagem: "Token inválido ou expirado" });
  }
  
};


