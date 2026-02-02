"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAuthRoutes = void 0;
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const router = (0, express_1.Router)();
const controller = new auth_controller_1.AuthController();
const registerAuthRoutes = (app) => {
    router.post('/login', controller.login);
    app.use('/api/auth', router);
};
exports.registerAuthRoutes = registerAuthRoutes;
