// src/routes/orderRoutes.js

const express = require('express');
const router = express.Router();
// Importa o Controller que você acabou de criar
const orderController = require('../controllers/OrderController'); 

// Rotas OBRIGATÓRIAS:

// 1. Criar um novo pedido (POST /order)
// URL: http://localhost:3000/order
router.post('/', orderController.createOrder); 

// 2. OPCIONAL: Listar todos os pedidos (GET /order/list)
router.get('/list', orderController.listOrders); 

// 3. Obter os dados do pedido (GET /order/:orderId)
// URL: http://localhost:3000/order/v10089016vdb
router.get('/:orderId', orderController.getOrderById);

// 4. OPCIONAL: Atualizar o pedido (PUT /order/:orderId)
router.put('/:orderId', orderController.updateOrder); 

// 5. OPCIONAL: Deletar o pedido (DELETE /order/:orderId)
router.delete('/:orderId', orderController.deleteOrder);

// Exporta o roteador para ser usado pelo server.js
module.exports = router;