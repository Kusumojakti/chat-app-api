import express from "express";
import { mst_user } from "@prisma/client";

declare global {
    namespace Express {
        export interface Request {
            user?: mst_user
        }
    }
    var sseClients: Map<string, import("express").Response>;
}