import { Router } from "express"
import {isUserExist} from "../middleware/authMiddleware.js";
import {registerUser} from "../controller/authController.js";

const authRouter = Router();

authRouter.post('/signup', isUserExist, registerUser);

export default authRouter;