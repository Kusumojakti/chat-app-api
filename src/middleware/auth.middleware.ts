import { NextFunction, Request, Response } from "express";
import { UVerifyToken } from "../utils/jwt.utils";

export const MAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { authorization } = req.headers;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                status: false,
                message: "Unauthorize!",
            });
        }

        const token = authorization.split(" ")[1];

        const userData = await UVerifyToken(token);

        req.user = userData;
        next();
    } catch (error: any) {
        return res.status(401).json({
            status: false,
            message: "Unauthorize!",
        });
    }
};