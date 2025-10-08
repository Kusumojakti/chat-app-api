import { IBaseResponse, IPageQuery } from "../interface/global.interface";
import { dbChatApps } from "../prisma/client.prisma";

export const SGetAllUser = async (
    query: IPageQuery
): Promise<IBaseResponse> => {
    try {
        const { page = 1, limit = 10 } = query;
        const offset = (page - 1) * limit;

        const users = await dbChatApps.mst_user.findMany({
            where: {
                deleted_at: null,
            },
            skip: offset,
            take: limit,
        });

        const totalData = await dbChatApps.mst_user.count({
            where: { deleted_at: null },
        });

        const totalPage = Math.ceil(totalData / limit);

        const records = users.map((user) => ({
            id: user.id,
            username: user.name,
            email: user.email,
            avatar: (user.avatar ?? "")
        }));

        const response: IBaseResponse = {
            status: true,
            message: records.length > 0 ? "Success Get All User" : "Not Found!",
            data: {
                page,
                limit,
                totalData: totalData,
                totalPage: totalPage,
                records,
            },
        };

        return response;
    } catch (error: any) {
        console.log("Error catching user: ", error);
        throw Error(error);
    }
};