export interface IBaseResponse<T = unknown> {
    status: boolean;
    message: string;
    data?: T
} 

export interface IPageQuery {
    page?: number;
    limit?: number;
}