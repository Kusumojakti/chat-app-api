import { IChatRequestBody, IRoomChatTitle } from "../interface/chat.interface";
import { IBaseResponse, IPageQuery } from "../interface/global.interface";
import { dbChatApps } from "../prisma/client.prisma";
import { askGemini } from "./gemini.service";

export const SSendChat = async (
    body: IChatRequestBody,
    userID: string
): Promise<IBaseResponse> => {
    try {
        const { conversationId, message } = body;

        if (!userID || typeof userID !== "string") {
            throw new Error("Invalid User ID");
        }

        let conversation = conversationId
            ? await dbChatApps.mst_conversation.findUnique({
                where: { id: conversationId }
            })
            : null;

        if (!conversation) {
            conversation = await dbChatApps.mst_conversation.create({
                data: {
                    userId: userID,
                    title: message.slice(0, 30),
                }
            });
        }

        const userMessage = await dbChatApps.trn_message.create({
            data: {
                conversationId: conversation.id,
                sender: "user",
                message,
                created_at: new Date()
            }
        });

        const client = globalThis.sseClients?.get(conversation.id)
        if (client) {
            client.write(`data: ${JSON.stringify({ type: "user", message: userMessage })}\n\n`)
        }

        const reply = await askGemini(message);

        const aiMessage = await dbChatApps.trn_message.create({
            data: {
                conversationId: conversation.id,
                sender: "assistant",
                message: reply,
                created_at: new Date()
            }
        });

        if (client) {
            client.write(`data: ${JSON.stringify({ type: "assistant", message: aiMessage })}\n\n`);
        }

        return {
            status: true,
            message: "Got your message loud and clear!",
            data: {
                conversationId: conversation.id, 
                userMessage,
                aiMessage
            }
        };

    } catch (error: any) {
        console.error("Error on ai:", error);
        throw new Error(error.message || "Whoops, something went wrong...");
    }
};

export const SGetConversation = async (
    userID: string
): Promise<IBaseResponse> => {
    try {
        if (!userID || typeof userID !== "string") {
            throw new Error("Invalid User ID")
        }

        const conversation = await dbChatApps.mst_conversation.findMany({
            where: {
                userId: userID,
                deleted_at: null
            }
        })

        if (!conversation) {
            return {
                status: false,
                message: "Ooopss sorry, i cant identify youu :(",
                data: undefined
            }
        }

        return {
            status: true,
            message: "Got it your all conversation friend",
            data: conversation
        }
    } catch (error: any) {
        console.log("Error catching user: ", error);
        throw Error(error);
    }
}

export const SUpdateTitleRoom = async (
    convesID: string,
    convesData: Partial<IRoomChatTitle>
): Promise<IBaseResponse> => {
    try {
        const findConves = await dbChatApps.mst_conversation.findUnique({
            where: { id: convesID }
        })

        if (!findConves) {
            return {
                status: false,
                message: "Ooopss your conversation not found",
                data: undefined
            }
        }

        const conves = await dbChatApps.mst_conversation.update({
            where: {
                id: convesID
            },
            data: {
                ...convesData,
                updated_at: new Date()
            }
        })

        return {
            status: true,
            message: "Yeaayy room chat success to update friend",
            data: conves
        }
    } catch (error: any) {
        console.error("error :", error)
        throw Error(error)
    }
}

export const SDetailChatRoom = async (
    convesID: string
): Promise<IBaseResponse> => {
    try {
        if (!convesID || typeof convesID !== "string") {
            throw new Error("Invalid Conversation ID");
        }

        const room = await dbChatApps.mst_conversation.findUnique({
            where: {
                id: convesID,
                deleted_at: null
            },
            include: {
                messages: {
                    orderBy: {
                        created_at: "asc" 
                    }
                }
            }
        });

        if (!room) {
            throw new Error("Conversation not found");
        }

        return {
            status: true,
            message: "Here’s your conversation history, enjoy the throwback ✨",
            data: room
        };

    } catch (error: any) {
        console.error("Oops error on detail chat: ", error);
        throw new Error(error.message || "Internal Server Error");
    }
};

