import { Router } from "express";
import * as Controller from "./auth.controller.js"
import validate from "../../common/middleware/validate.middleware.js";
import RegisterDto from "./dto/regster.dto.js";
import { authenticate } from "./auth.middleware.js";
import loginDto from "./dto/login.dto.js";
import { upload } from "../../common/middleware/multer.middleware.js";
const router=Router()

router.post("/register",validate(RegisterDto),Controller.register)

router.post("/login",validate(loginDto),Controller.login)
router.post("/logout",authenticate,Controller.logout)
router.get("/profile",authenticate,Controller.getMe)
router.post("/avatar",authenticate,upload.single("avatar"),Controller.uploadAvatar)
router.get("/verify-email/:token",Controller.verifyEmail)
export default router