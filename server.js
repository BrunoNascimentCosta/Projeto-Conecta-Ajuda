require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


const routes = require('./src/routes/routes');
const authRoutes = require('./src/routes/authRoutes');


app.use('/api/auth', authRoutes);
app.use('/api/posts', routes);

app.get("/", (req, res) => res.send("API Rodando!"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {

    console.log(`\n🔗 Link local: http://localhost:${PORT}`);
    console.log(`🚀 Servidor rodando com sucesso!`);   
});

