export const env = {
    PORT: process.env.PORT || 3000,
    JWT: {
        SECRET: process.env.JWT_SECRET || "secret",
        EXPIRED: process.env.JWT_EXPIRED || "5m",
        REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "refreshsecret",
        EXPIRED_REFRESH: process.env.JWT_REFRESH_EXPIRED || "2d"
    } 
}