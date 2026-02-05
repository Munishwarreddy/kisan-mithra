"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../utils/authMiddleware");
const router = (0, express_1.Router)();
router.use(authMiddleware_1.verifyToken);
router.get('/profile', userController_1.getProfile);
router.put('/profile', userController_1.updateProfile);
router.get('/', (0, authMiddleware_1.authorizeRoles)('admin'), (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Get all users endpoint - to be implemented (Admin only)'
    });
});
exports.default = router;
//# sourceMappingURL=userRoutes.js.map