import { Router } from "express"
import {isUserExist, isUserPasswordValid} from "../middleware/authMiddleware.js";
import {registerUser, signInUser} from "../controller/authController.js";

const authRouter = Router();

authRouter.post('/signup', isUserExist, registerUser);

authRouter.post('/signin', isUserPasswordValid, signInUser);

export default authRouter;