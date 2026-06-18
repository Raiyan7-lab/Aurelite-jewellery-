const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/auth.contoller");
authRouter.post("/login", authController.RegisterController);

module.exports = authRouter;
