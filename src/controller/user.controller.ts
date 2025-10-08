import { NextFunction, Request, Response } from "express";
import { SGetAllUser } from "../service/user.service";

export const CGetAllUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { page = "1", limit = "10" } = req.query;
        const data = await SGetAllUser({
            page: parseInt(page as string),
            limit: parseInt(limit as string),
        });
        res.status(200).json(data);
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error",
        });
    }
};