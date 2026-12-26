import { Router } from "express";
import * as Controller from "./auth.controller.js"
import validate from "../../common/middleware/validate.middleware.js";
import RegisterDto from "./dto/regster.dto.js";
import { authenticate } from "./auth.middleware.js";
import loginDto from "./dto/login.dto.js";
import { upload } from "../../common/middleware/multer.middleware.js";
const authrouter=Router()

authrouter.post("/register",validate(RegisterDto),Controller.register)

authrouter.post("/login",validate(loginDto),Controller.login)
authrouter.post("/logout",authenticate,Controller.logout)
authrouter.get("/profile",authenticate,Controller.getMe)
authrouter.post("/avatar",authenticate,upload.single("avatar"),Controller.uploadAvatar)
authrouter.get("/verify-email/:token",Controller.verifyEmail)

export default authrouter