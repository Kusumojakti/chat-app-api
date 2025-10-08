import { Router } from "express";
import { CGetAllUser } from "../controller/user.controller";
import { MAuth } from "../middleware/auth.middleware";

const router = Router()

router.get("/",MAuth, CGetAllUser)

export default router