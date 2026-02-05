"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_js_1 = require("../utils/authMiddleware.js");
const router = (0, express_1.Router)();
router.use(authMiddleware_js_1.verifyToken);
router.get('/profile', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'User profile endpoint - to be implemented',
        data: { user: req.user?.getProfile() }
    });
});
router.put('/profile', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Update profile endpoint - to be implemented'
    });
});
router.get('/', (0, authMiddleware_js_1.authorizeRoles)('admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get all users endpoint - to be implemented (Admin only)'
    });
});
exports.default = router;
//# sourceMappingURL=userRoutes.js.map