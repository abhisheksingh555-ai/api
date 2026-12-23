import { Router } from "express";
import registerController from "../controllers/register.controller.js";
import loginController from "../controllers/login.controller.js";
import { getAllUsers } from "../controllers/allUser.controller.js";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/users", getAllUsers);

export default router;