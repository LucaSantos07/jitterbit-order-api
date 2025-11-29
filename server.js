// server.js

// Passo 1: Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
// Passo 2: Importa o arquivo de Rotas
const orderRoutes = require('./src/routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGODB_URI; // Pega a string do arquivo .env

// Middleware para processar o corpo das requisições como JSON
app.use(express.json());

// Conexão com o MongoDB
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ Conexão com o MongoDB estabelecida com sucesso!');

        // Passo 3: Conecta o Express ao arquivo de rotas, usando o prefixo '/order'
        app.use('/order', orderRoutes);

        // Inicia o servidor Express
        app.listen(PORT, () => {
            console.log(` Servidor rodando em http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error(' Erro de conexão ao MongoDB:', err.message);
        // Encerra a aplicação em caso de falha de conexão crítica
        process.exit(1);
    });