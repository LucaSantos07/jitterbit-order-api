// src/controllers/UserController.js

const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Função utilitária para gerar o token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1h', // O token expira em 1 hora
    });
};

// 1. Registrar um novo usuário (POST)
exports.registerUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        const userExists = await User.findOne({ username });

        if (userExists) {
            return res.status(400).json({ error: 'Usuário já existe' });
        }

        const user = await User.create({ username, password });

        if (user) {
            // CORREÇÃO: Usar 'return' para garantir que a execução pare aqui
            return res.status(201).json({
                _id: user._id,
                username: user.username,
                token: generateToken(user._id),
            });
        }
        // Se a criação falhar por outro motivo não capturado, retorna 400
        return res.status(400).json({ error: 'Dados do usuário inválidos' });
        
    } catch (error) {
        // Para debug, se você vir este erro no terminal, é um erro de DB/servidor
        console.error("Erro no registro:", error); 
        res.status(500).json({ error: error.message });
    }
};

// 2. Autenticar usuário e gerar token (Login - POST)
exports.authUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (user && (await user.matchPassword(password))) {
            // CORREÇÃO: Usar 'return'
            return res.json({
                _id: user._id,
                username: user.username,
                token: generateToken(user._id),
            });
        } else {
            return res.status(401).json({ error: 'Nome de usuário ou senha inválidos' });
        }
    } catch (error) {
        console.error("Erro no login:", error);
        res.status(500).json({ error: error.message });
    }
};