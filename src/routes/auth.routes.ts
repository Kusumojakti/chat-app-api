import { Router } from "express";
import { CGetProfileMe, CLoginUser, CRegisterUser, CUpdateProfile } from "../controller/auth.controller";
import multer from "multer";
import { MAuth } from "../middleware/auth.middleware";

const router = Router()
const upload = multer({ storage: multer.memoryStorage() });

router.post("/login", CLoginUser);
router.post("/register", upload.single("avatar"), CRegisterUser);
router.get("/me", MAuth, CGetProfileMe)
router.put("/update", MAuth, upload.single("avatar"), CUpdateProfile)


export default router