"use strict";
exports.__esModule = true;
var mongoose_1 = require("mongoose");
var vehicleSchema = new mongoose_1.Schema({
    plate: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true,
        minlength: 7,
        maxlength: 8,
        index: true
    },
    renavam: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        index: true
    },
    brand: {
        typee: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    model: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },
    year: {
        type: Number,
        required: true,
        min: 1900,
        max: 2100
    },
    color: {
        type: String,
        required: true,
        trim: true,
        maxlength: 30
    },
    category: {
        type: String,
        "enum": ["PARTICULAR", "OFICIAL", "COMERCIAL", "SERVICO"],
        "default": "PARTICULAR",
        index: true
    },
    type: {
        type: String,
        "enum": ["CARRO", "MOTO", "CAMINHAO", "ONIBUS", "UTILITARIO"]
    }
});
