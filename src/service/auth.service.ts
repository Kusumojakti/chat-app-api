import bcrypt, { compare } from "bcrypt";
import { IGetProfile, ILoginRequestBody, IRegisterRequestBody } from "../interface/auth.interface";
import { IBaseResponse } from "../interface/global.interface";
import { dbChatApps } from "../prisma/client.prisma";
import { UCreateToken } from "../utils/jwt.utils";
import cloudinary from "../config/cloudinary.config";

export const SAuthLogin = async (
    params: ILoginRequestBody
): Promise<IBaseResponse> => {
    try {
        const { email, password } = params;

        const ismeExist = await dbChatApps.mst_user.findFirst({
            where: {
                email: email
            }
        })

        if (!ismeExist) {
            throw Error("Looks like you don’t have an account yet Please sign up first!");
        }

        const isPasswordTrue = await compare(password, ismeExist.password ?? "");

        if (!isPasswordTrue) {
            throw Error("Oops... that password doesn’t look right lets Try again!");
        }

        const accessToken = UCreateToken({
            id: ismeExist.id
        })

        // const key = `me-${
        //   ismeExist.id
        // }-${ismeExist.role.toLowerCase()}:token:${accessToken.split(".")[2]}`;

        // await redisClient.hSet(key, {
        //   accessToken,
        // });

        // const exp = 15 * 60;

        // await redisClient.expire(key, exp, "NX");

        return {
            status: true,
            message: "Login successful! Welcome back",
            data: {
                token: accessToken,
            },
        };
    } catch (error: any) {
        console.log(error)
        throw Error(error)
    }
}

export const SAuthRegister = async (
    body: IRegisterRequestBody,
    file?: Express.Multer.File
): Promise<IBaseResponse> => {
    try {
        const { email, password } = body

        const ismeExist = await dbChatApps.mst_user.findUnique({
            where: { email }
        })

        if (ismeExist) {
            throw Error("Oops! This email is already registered, Try logging in instead!")
        }

        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(password, saltRounds);

        let avatarUrl = null

        if (file) {
            const result = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "avatars-chatapps",
                        transformation: [{ crop: "fill" }],
                    },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                uploadStream.end(file.buffer);
            });

            avatarUrl = (result as any).secure_url;
        }


        const me = await dbChatApps.mst_user.create({
            data: {
                ...body,
                password: hashPassword,
                avatar: avatarUrl,
                created_at: new Date(),
            },
        });
        return {
            status: true,
            message: "Yay! Your account has been created. Welcome friend!",
            data: { me },
        };
    } catch (error) {
        console.error("Error Creating me : ", error);
        throw new Error("Oops! Something went wrong while creating your account. Try again!");
    }
}

export const SProfileMe = async (
    userID: string
): Promise<IBaseResponse<IGetProfile>> => {
    try {
        if (!userID || typeof userID !== "string") {
            throw new Error("Invalid User ID")
        }

        const me = await dbChatApps.mst_user.findUnique({
            where: {
                id: userID
            }
        })

        if (!me) {
            return {
                status: false,
                message: "Ooopss sorry, i cant identify youu :(",
                data: undefined
            }
        }

        const mappedData: IGetProfile = {
            id: me.id,
            name: me.name ?? "",
            email: me.email ?? "",
            avatar: me.avatar ?? null,
            created_at: me.created_at,
            updated_at: me.updated_at ?? null,
            deleted_at: me.deleted_at ?? null,
        }

        return {
            status: true,
            message: "Gotchaaa i catch you friend",
            data: mappedData,
        };
    } catch (error: any) {
        console.error("Oopss error friend hihi: ", error);
        throw new Error(error.message || "Internal Server Error");
    }
}

export const SUpdateProfile = async (
    userId: string,
    userData: Partial<IRegisterRequestBody> & { file?: Express.Multer.File }
): Promise<IBaseResponse> => {
    try {
        const findUser = await dbChatApps.mst_user.findUnique({
            where: { id: userId }
        })

        if (!findUser) {
            return {
                status: false,
                message: "Ooopss sorry, i cant identify youu",
                data: undefined
            }
        }

        let avatarUrl = findUser.avatar

        if (userData.file) {
            if (findUser.avatar) {
                const publicID = findUser.avatar.split("/").pop()?.split(".")[0];
                if (publicID) {
                    await cloudinary.uploader.destroy(`avatars-chatapps/${publicID}`)
                }
            }

            const result = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "avatars-chatapps",
                        transformation: [{ crop: "fill" }],
                    },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                uploadStream.end(userData.file?.buffer);
            });

            avatarUrl = (result as any).secure_url;
        }

        const { file, ...rest } = userData;

        const user = await dbChatApps.mst_user.update({
            where: { id: userId },
            data: {
                ...rest,
                avatar: avatarUrl, 
                updated_at: new Date(),
            }
        })

        return {
            status: true,
            message: "Yeaaayy, your profile has been updated",
            data: user
        };
    } catch (error: any) {
        console.log("error", error);
        throw Error(error);
    }
}
