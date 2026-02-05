"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_js_1 = require("../utils/authMiddleware.js");
const router = (0, express_1.Router)();
router.get('/', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get orders endpoint - to be implemented'
    });
});
router.get('/:id', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get order endpoint - to be implemented'
    });
});
router.post('/', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(201).json({
        success: true,
        message: 'Create order endpoint - to be implemented (Consumer only)'
    });
});
router.put('/:id/status', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Update order status endpoint - to be implemented (Farmer/Admin only)'
    });
});
exports.default = router;
//# sourceMappingURL=orderRoutes.js.map