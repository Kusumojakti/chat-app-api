import { NextFunction, Request, Response } from "express";
import { SAuthLogin, SAuthRegister, SProfileMe, SUpdateProfile } from "../service/auth.service";

export const CLoginUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const resData = await SAuthLogin(req.body);

        res.status(200).json(resData);
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error"
        })
    }
}

export const CRegisterUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const body = req.body;
        const file = req.file; 

        const resData = await SAuthRegister(body, file);

        res.status(200).json(resData);
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error",
        });
    }
};

export const CGetProfileMe = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.user?.id || typeof req.user.id !== "string" || req.user.id.trim() === "") {
            throw new Error ("Heyy friend, you need User ID to access")
        }

        const resData = await SProfileMe(req.user.id)

        res.status(200).json(resData)
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error",
        })
    }
}

export const CUpdateProfile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.user?.id || typeof req.user.id !== "string" || req.user.id.trim() === "") {
            throw new Error("Heyy friend, you need User ID to access")
        }

        const body = req.body;
        const file = req.file;

        const resData = await SUpdateProfile(req.user.id, {
            ...body,
            file,
        });
        res.status(200).json(resData);
    } catch (error: any) {
        res.status(400).json({
            status: false,
            message: error.message || "Internal Server Error",
        })
    }
}

