"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_js_1 = require("../utils/authMiddleware.js");
const router = (0, express_1.Router)();
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get categories endpoint - to be implemented'
    });
});
router.get('/:id', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get category endpoint - to be implemented'
    });
});
router.post('/', authMiddleware_js_1.verifyToken, (0, authMiddleware_js_1.authorizeRoles)('admin'), (req, res) => {
    res.status(201).json({
        success: true,
        message: 'Create category endpoint - to be implemented (Admin only)'
    });
});
router.put('/:id', authMiddleware_js_1.verifyToken, (0, authMiddleware_js_1.authorizeRoles)('admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Update category endpoint - to be implemented (Admin only)'
    });
});
router.delete('/:id', authMiddleware_js_1.verifyToken, (0, authMiddleware_js_1.authorizeRoles)('admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Delete category endpoint - to be implemented (Admin only)'
    });
});
exports.default = router;
//# sourceMappingURL=categoryRoutes.js.map