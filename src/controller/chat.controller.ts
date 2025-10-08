import { NextFunction, Request, Response } from "express";
import { SDetailChatRoom, SGetConversation, SSendChat, SUpdateTitleRoom } from "../service/chat.service";
import { SGetAllUser } from "../service/user.service";

export const CChatWithGemini = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        if (!req.user?.id || typeof req.user.id !== "string" || req.user.id.trim() === "") {
            throw new Error("Heyy friend, you need User ID to access")
        }

        const resData = await SSendChat(req.body, req.user.id)

        res.status(200).json(resData)
    } catch (error: any) {
        res.status(500).json({ status: false, message: error.message });
    }
}

export const CGetAllConversation = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        if (!req.user?.id || typeof req.user.id !== "string" || req.user.id.trim() === "") {
            throw new Error("Heyy friend, you need User ID to access")
        }

        const resData = await SGetConversation(req.user?.id)

        res.status(200).json(resData)
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error"
        })
    }
}

export const CUpdateTitleRoom = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const resData = await SUpdateTitleRoom(
            req.params.id,   
            req.body         
        );

        res.status(200).json(resData)
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error"
        })
    }
}

export const CGetRoomChatDetail = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        const resData = await SDetailChatRoom(req.params.id)

        res.status(200).json(resData)
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error"
        })
    }
}

export const CChatStream = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Connection", "keep-alive");

        const conversationId = req.params.conversationId

        res.write(`data: ${JSON.stringify({ type: "info", message: "Connected to stream", conversationId })}\n\n`)

        globalThis.sseClients = globalThis.sseClients || new Map();
        globalThis.sseClients.set(conversationId, res);

        req.on("close", () => {
            globalThis.sseClients.delete(conversationId)
        });
    } catch (error: any) {
        res.end()
    }
}