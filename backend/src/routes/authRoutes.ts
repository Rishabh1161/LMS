import express from 'express'
import { login, logout, signUp } from '../controller/auth/authController.ts'
import { refreshAccessToken } from '../utils/tokens/refresh.ts'

const authRouter = express.Router()


authRouter.post("/signup", signUp)
authRouter.post("/login",login)
authRouter.get("/logout",logout)
authRouter.get("/refresh-token",refreshAccessToken)


export default authRouter;