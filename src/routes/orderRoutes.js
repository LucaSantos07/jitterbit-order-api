const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');

const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

// --- ROTAS (Protegidas) ---

// Criar Pedido
router.post('/', OrderController.createOrder);

// Listar Todos os Pedidos
router.get('/list', OrderController.listOrders);

// Consulta Pedido
router.get('/:orderId', OrderController.getOrderById);

// Alteração no Pedido
router.put('/:orderId', OrderController.updateOrder);

// Deelatar Pedido
router.delete('/:orderId', OrderController.deleteOrder);

module.exports = router;