import jwt from "jsonwebtoken"

export const generateAccessToken = async(userId: number) => {
    const secret = process.env.ACCESS_SECRET!
    const payload = { id: userId }
    const accessToken = jwt.sign(
        payload,
        secret,
        { expiresIn: '15m' }
    )
    return accessToken
}

export const generateRefreshToken = async(userId: number) => {
    const secret = process.env.REFRESH_SECRET!
    const payload = { id: userId }
    const refreshToken = jwt.sign(
        payload,
        secret,
        { expiresIn: '7d' }
    )
    return refreshToken
}