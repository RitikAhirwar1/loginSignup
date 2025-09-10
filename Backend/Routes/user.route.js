const express = require("express")
const { userLogin, userRegister } = require("../Controllers/userController.js")
const userRoute = express.Router();

userRoute.post("/login", userLogin)
userRoute.post("/register", userRegister)


module.exports = { userRoute }