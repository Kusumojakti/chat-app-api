import { Router } from "express";
import { CChatStream, CChatWithGemini, CGetAllConversation, CGetRoomChatDetail, CUpdateTitleRoom } from "../controller/chat.controller";
import { MAuth } from "../middleware/auth.middleware";

const router = Router()

router.post("/chat", MAuth, CChatWithGemini)
router.get("/", MAuth, CGetAllConversation)
router.put("/chat/:id/rename", MAuth, CUpdateTitleRoom)
router.get("/chat/:id", MAuth, CGetRoomChatDetail)
router.get("/chat/stream/:conversationId", MAuth, CChatStream)

export default router