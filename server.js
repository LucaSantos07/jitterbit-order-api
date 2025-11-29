// server.js

// 1. REQUIRES E VARIÁVEIS DE AMBIENTE (TOPO)
require('dotenv').config();
const userRoutes = require('./src/routes/userRoutes');
const orderRoutes = require('./src/routes/orderRoutes'); // Garante que OrderRoutes está aqui


const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI;

// 2. MIDDLEWARES GLOBAIS (ANTES DAS ROTAS)
// Este middleware é obrigatório para que req.body seja preenchido em requisições POST/PUT
app.use(express.json()); 

// 3. DEFINIÇÃO DAS ROTAS (APÓS O express.json())
app.use('/api/users', userRoutes); // Rotas de Registro e Login
app.use('/order', orderRoutes);   // Rotas de Pedido (agora protegidas)

// 4. CONEXÃO COM O MONGODB E INÍCIO DO SERVIDOR
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Conexão com o MongoDB estabelecida com sucesso!');
        
        // Inicia o servidor Express
        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Erro de conexão ao MongoDB:', err.message);
        // Encerra a aplicação em caso de falha de conexão crítica
        process.exit(1); 
    });