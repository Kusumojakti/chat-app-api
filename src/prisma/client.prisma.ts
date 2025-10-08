import { PrismaClient } from "@prisma/client"

const dbChatApps = new PrismaClient();

export { dbChatApps }