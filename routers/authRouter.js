import exspress from "express";
import { login } from "../controllers/authController.js";
const AuthRouter =new exspress.Router();

AuthRouter.post("/login", login )


export default AuthRouter;