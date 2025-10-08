import jwt from "jsonwebtoken";
import { IJwtUserPayload } from "../interface/jwt.interface";
import { env } from "../config/env.config";
import ms from "ms";
import { dbChatApps } from "../prisma/client.prisma";
import { mst_user } from "@prisma/client";

export const UCreateToken = (payload: IJwtUserPayload) =>
    jwt.sign(payload, env.JWT.SECRET, {
        expiresIn: env.JWT.EXPIRED as ms.StringValue,
        algorithm: "HS256",
    });

export const UVerifyToken = async (token: string): Promise<mst_user> => {
    try {
        const tokenData = jwt.verify(token, env.JWT.SECRET) as IJwtUserPayload;

        if (!tokenData || !tokenData.id) {
            throw Error("Failed Verify Token!");
        }

        const user = await dbChatApps.mst_user.findUnique({
            where: {
                id: tokenData.id,
            },
        });

        if (!user) {
            throw Error("User not found!");
        }
        return user;
    } catch (error: any) {
        console.log("Error Verify Token : ", error);
        throw Error(error);
    }
};