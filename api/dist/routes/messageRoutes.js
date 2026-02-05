"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_js_1 = require("../utils/authMiddleware.js");
const router = (0, express_1.Router)();
router.get('/', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get conversations endpoint - to be implemented'
    });
});
router.get('/:userId', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get conversation endpoint - to be implemented'
    });
});
router.post('/', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(201).json({
        success: true,
        message: 'Send message endpoint - to be implemented'
    });
});
router.put('/:id/read', authMiddleware_js_1.verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Mark message as read endpoint - to be implemented'
    });
});
exports.default = router;
//# sourceMappingURL=messageRoutes.js.map