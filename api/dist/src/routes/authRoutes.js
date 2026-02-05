"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_js_1 = require("../controllers/authController.js");
const authMiddleware_js_1 = require("../utils/authMiddleware.js");
const router = (0, express_1.Router)();
router.post('/register', authController_js_1.register);
router.post('/login', authController_js_1.login);
router.get('/me', authMiddleware_js_1.verifyToken, authController_js_1.getMe);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map