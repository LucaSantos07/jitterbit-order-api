// src/middleware/auth.js - Middleware para verificar o JWT

const jwt = require('jsonwebtoken');

exports.protect = async (req, res, next) => {
    let token;

    // 1. Verificar se o token existe no header Authorization (Bearer Token)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // O token está no formato: "Bearer TOKEN_AQUI"
            token = req.headers.authorization.split(' ')[1];

            // 2. Verificar e decodificar o token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Se for válido, prosseguir para o Controller
            next(); 
        } catch (error) {
            // Loga o erro de falha de token para debug
            console.error("Erro de verificação JWT:", error);
            return res.status(401).json({ error: 'Não autorizado, token falhou.' });
        }
    }

    if (!token) {
        // Se o token estiver ausente, retorna 401
        return res.status(401).json({ error: 'Não autorizado, nenhum token encontrado.' });
    }
};