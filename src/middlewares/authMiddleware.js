const jwt = require('jsonwebtoken');

// A chave secreta deve ser a MESMA usada para gerar o token no Login
// Idealmente, deve vir do .env
const JWT_SECRET = process.env.JWT_SECRET || 'sua_chave_secreta_aqui';

module.exports = (req, res, next) => {
    // 1. Buscar o token no cabeçalho da requisição
    const authHeader = req.headers.authorization;

    // Verifica se o cabeçalho existe
    if (!authHeader) {
        return res.status(401).json({ error: 'Nenhum token fornecido.' });
    }

    // O formato padrão é "Bearer <token>", então separamos para pegar só o token
    const parts = authHeader.split(' ');

    if (parts.length !== 2) {
        return res.status(401).json({ error: 'Erro no formato do token.' });
    }

    const [scheme, token] = parts;

    if (!/^Bearer$/i.test(scheme)) {
        return res.status(401).json({ error: 'Token mal formatado.' });
    }

    // 2. Verificar se o token é válido
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ error: 'Token inválido.' });
        }

        // Se deu tudo certo, salvamos o ID do usuário na requisição para uso futuro
        req.userId = decoded.id;
        
        // Passa para a próxima etapa (o Controller)
        return next();
    });
};