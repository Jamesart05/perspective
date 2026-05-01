import { NextFunction, Request, Response } from "express";
import { logInService, registerService } from "./auth.services";
import { generateAccessToken, generateRefreshToken } from "../utils/generateToken";

export const logInController = async( req: Request, res: Response, next: NextFunction ) => {
    try {
        const data = await logInService(req.body)
        const accessToken = generateAccessToken(data.id)
        const refreshToken = generateRefreshToken(data.id)

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            accessToken,
            data,
            msg: "Login successful"
        })
    } catch(error) {
        res.status(401).json({
            msg: (error as Error).message
        })
    }
}

export const registerController = async( req: Request, res: Response, next: NextFunction ) => {
    try {
        const user = await registerService(req.body)
        console.log('user created', user)
        res.status(201).json({
            user,
            msg: "User registered successfully"
        })
    } catch(error) {
        res.status(401).json({
            msg: (error as Error).message
        })
    }
}

export const logOutController = async( req: Request, res: Response, next: NextFunction ) => {
    res.clearCookie("refreshToken").status(200).json({ message: 'Logged out' })
}