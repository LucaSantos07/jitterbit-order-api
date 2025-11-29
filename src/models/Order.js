// src/models/Order.js

const mongoose = require('mongoose');

// Define o Schema para os itens dentro do pedido (items array)
const itemSchema = new mongoose.Schema({
    // idItem (Input) -> productId (DB)
    productId: { 
        type: Number, 
        required: true 
    },
    // quantidadeltem (Input) -> quantity (DB)
    quantity: { 
        type: Number, 
        required: true 
    },
    // valorltem (Input) -> price (DB)
    price: { 
        type: Number, 
        required: true 
    }
}, { _id: false }); // Não cria um ObjectId automático para cada item

// Define o Schema principal do Pedido
const orderSchema = new mongoose.Schema({
    // numeroPedido (Input) -> orderId (DB)
    orderId: { 
        type: String, 
        required: true, 
        unique: true // Garante que não haverá pedidos duplicados
    },
    // valorTotal (Input) -> value (DB)
    value: { 
        type: Number, 
        required: true 
    },
    // dataCriacao (Input) -> creationDate (DB)
    creationDate: { 
        type: Date, 
        required: true 
    },
    // Array de subdocumentos
    items: [itemSchema]
}, {
    timestamps: true // Adiciona 'createdAt' e 'updatedAt'
});

module.exports = mongoose.model('Order', orderSchema);