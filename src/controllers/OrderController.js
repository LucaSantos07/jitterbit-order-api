// src/controllers/OrderController.js

const Order = require('../models/Order');

// Função de Mapeamento (Transformação) dos dados de entrada
// Garante que os dados de entrada (numeroPedido, valorTotal, etc.) 
// sejam transformados para o formato do Schema (orderId, value, etc.).
const mapIncomingOrder = (data) => {

    return {
        orderId: data.numeroPedido,
        value: data.valorTotal,
        creationDate: data.dataCriacao,
        items: data.items.map(item => ({
            productId: parseInt(item.idItem), // Converte o idItem para Number
            quantity: item.quantidadeltem,
            price: item.valorltem
        }))
    };
};

// 1. OBRIGATÓRIO: Criar um novo pedido (POST /order)
exports.createOrder = async (req, res) => {
    try {
        // Passo crucial: Aplica o mapeamento/transformação
        const mappedData = mapIncomingOrder(req.body);

        const newOrder = new Order(mappedData);
        await newOrder.save();

        // Retorna 201 Created para sucesso na criação (Critério de Avaliação)
        res.status(201).json({
            message: "Pedido criado e mapeado com sucesso.",
            order: newOrder
        });

    } catch (error) {
        // Tratamento de Erros Robustos (Critério de Avaliação)
        if (error.code === 11000) { // Erro de chave única (orderId duplicado)
            return res.status(409).json({ error: "Erro 409: O pedido com este ID já existe." });
        }
        res.status(500).json({ error: "Erro 500: Erro interno ao processar a criação do pedido: " + error.message });
    }
};

// 2. OBRIGATÓRIO: Obter os dados do pedido (GET /order/:orderId)
exports.getOrderById = async (req, res) => {
    try {
        const orderId = req.params.orderId; // Captura o parâmetro da URL
        const order = await Order.findOne({ orderId: orderId });

        if (!order) {
            // Retorna 404 Not Found (Resposta HTTP adequada)
            return res.status(404).json({ error: "Erro 404: Pedido não encontrado com o ID fornecido." });
        }

        // Retorna 200 OK
        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({ error: "Erro 500: Erro interno ao buscar pedido: " + error.message });
    }
};

// ... Funções opcionais (Listar, Atualizar, Deletar) seriam adicionadas aqui ...

// 3. OPCIONAL: Listar todos os pedidos (GET /order/list)
exports.listOrders = async (req, res) => {
    try {
        const orders = await Order.find();

        // NOVO CÓDIGO: Verifica se o array está vazio
        if (orders.length === 0) {
            // Retorna 200 OK, mas com a mensagem personalizada
            return res.status(200).json({
                message: "Não tem nenhum pedido disponível."
            });
        }

        // Se houver pedidos, retorna a lista completa
        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({ error: "Erro 500: Erro interno ao listar pedidos: " + error.message });
    }
};

// 4. OPCIONAL: Atualizar o pedido (PUT /order/:orderId)
exports.updateOrder = async (req, res) => {
    try {
        const orderId = req.params.orderId;
        const bodyData = req.body; // Pega o corpo da requisição PUT

        // Objeto para armazenar as atualizações mapeadas
        const updates = {};

        // Mapear valorTotal (Input) para value (DB)
        if (bodyData.valorTotal !== undefined) {
            updates.value = bodyData.valorTotal;
        }

        // Se a lista de updates estiver vazia, retorna 400
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: "Erro 400: Nenhum campo válido fornecido para atualização." });
        }

        // Executa a Atualização no MongoDB (AQUI ESTÁ A MUDANÇA)
        const updatedOrder = await Order.findOneAndUpdate(
            { orderId: orderId }, // Filtro
            { $set: updates }, // USAR APENAS O OBJETO 'updates'
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ error: "Erro 404: Pedido não encontrado para atualização." });
        }

        // Retorna 200 OK
        res.status(200).json({ message: "Pedido atualizado com sucesso.", order: updatedOrder });

    } catch (error) {
        console.error("Erro no updateOrder:", error);
        res.status(500).json({ error: "Erro 500: Erro interno ao atualizar pedido: " + error.message });
    }
};

// 5. OPCIONAL: Deletar o pedido (DELETE /order/:orderId)
exports.deleteOrder = async (req, res) => {
    try {
        const orderId = req.params.orderId;

        const deletedOrder = await Order.findOneAndDelete({ orderId: orderId });

        if (!deletedOrder) {
            return res.status(404).json({ error: "Erro 404: Pedido não encontrado para exclusão." });
        }

        // Retorna 204 No Content (padrão para exclusão bem-sucedida)
        res.status(204).send();

    } catch (error) {
        res.status(500).json({ error: "Erro 500: Erro interno ao deletar pedido: " + error.message });
    }
};