"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_js_1 = require("../utils/authMiddleware.js");
const router = (0, express_1.Router)();
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get all products endpoint - to be implemented'
    });
});
router.get('/:id', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get product endpoint - to be implemented'
    });
});
router.post('/', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(201).json({
        success: true,
        message: 'Create product endpoint - to be implemented (Farmer only)'
    });
});
router.put('/:id', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Update product endpoint - to be implemented (Farmer only)'
    });
});
router.delete('/:id', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Delete product endpoint - to be implemented (Farmer only)'
    });
});
exports.default = router;
//# sourceMappingURL=productRoutes.js.map