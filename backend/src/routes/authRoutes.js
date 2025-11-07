import { Router } from "express"
import {isUserExist, isUserPasswordValid} from "../middleware/authMiddleware.js";
import {registerUser, signInUser} from "../controller/authController.js";
import { inputValidation } from "../middleware/inputValidation.js";
import { loginSchema, registerSchema } from "../validation/authValidation.js";

const authRouter = Router();

authRouter.post('/signup',inputValidation(registerSchema), isUserExist, registerUser);

authRouter.post('/signin', inputValidation(loginSchema), isUserPasswordValid, signInUser);

export default authRouter;