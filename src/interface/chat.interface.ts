export interface IChatRequestBody {
    conversationId : string 
    message : string
}

export interface IChatResponse {
    id: string;
    conversationId: string;
    message: string;
}

export interface IRoomChatTitle {
    title: string
}