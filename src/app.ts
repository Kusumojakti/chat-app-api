import express, { json, Request, Response, urlencoded } from "express"
import cors from 'cors'
import authRouter from "./routes/auth.routes";
import userRouter from "./routes/user.routes";
import chatRouter from "./routes/chat.routes"

const app = express()
const port = 3000

app.use(cors())
app.use(json())
app.use(urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/ai", chatRouter);

app.listen(port, () => {
    console.log("App running on port", port);
});