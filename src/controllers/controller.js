const pool = require('../config/db');
const Joi = require('joi');


const postSchema = Joi.object({
  titulo: Joi.string().min(3).required(),
  conteudo: Joi.string().required()
});

const controller = {

  // CREATE(Post)
  create: async (req, res) => {
    const { error } = postSchema.validate(req.body);
    if (error) return res.status(400).json({ erro: error.details[0].message });

    try {
      const { titulo, conteudo } = req.body;
      const resultado = await pool.query(
        "INSERT INTO post (titulo, conteudo, usuario_id) VALUES ($1, $2, $3) RETURNING *",
        [titulo, conteudo, req.usuario.id]
      );
      res.status(201).json(resultado.rows[0]);
    } catch (err) {
      res.status(500).json({ erro: "Erro ao criar post" });
    }
  },

  // READ (Get)
  listAll: async (req, res) => {
    try {
      const resultado = await pool.query(`
        SELECT p.*, u.nome as autor 
        FROM post p 
        JOIN usuarios u ON p.usuario_id = u.id 
        ORDER BY p.criado_em DESC
      `);
      res.json(resultado.rows);
    } catch (err) {
      res.status(500).json({ erro: "Erro ao buscar posts" });
    }
  },

  //UPDATE (Put)
   update: async (req, res) => {
    const { id } = req.params;
    const { titulo, conteudo } = req.body;
    try {
      
      const post = await pool.query("SELECT * FROM post WHERE id = $1", [id]);
      if (post.rows.length === 0) return res.status(404).json({ erro: "Post não encontrado" });
      if (post.rows[0].usuario_id !== req.usuario.id) return res.status(403).json({ erro: "Sem permissão" });

      
      const resultado = await pool.query(
        "UPDATE post SET titulo = $1, conteudo = $2 WHERE id = $3 RETURNING *",
        [titulo, conteudo, id]
      );
      res.json(resultado.rows[0]);
    } catch (err) {
      res.status(500).json({ erro: "Erro ao atualizar" });
    }
  },

  // DELETE (Delete)
  delete: async (req, res)=>{
    const {id} = req.params;
    try{
      const post = await pool.query("SELECT * FROM post WHERE id = $1", [id]);

      if(post.rows.length === 0){
        return res.status(404).json({ erro: "Post não encontrado" }); 
      } 
        
      if(post.rows[0].usuario_id !== req.usuario.id){
        return res.status(403).json({ erro: "Sem permição"}); 
      } 

      await pool.query("DELETE FROM post WHERE id = $1",[id]);
      
      res.json({ mensagem: "Post deletado com sucesso!"});
    }catch(err){
      res.status(500).json({ erro: "Erro ao deletar"});
    }
  },

};

module.exports = controller;

