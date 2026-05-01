import { prisma } from "../lib/prisma";
import { userType } from "../types/types";
import bcrypt from "bcrypt"

type LogDetails = {
    email:string,
    password:string
}

export const logInService = async (data: LogDetails) => {
    const { email, password }: LogDetails = data
    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    })
    const correctPassword = await bcrypt.compare(password, user?.password!)

    if( !user ) throw new Error( "Invalid credentials" ) 
    if( !correctPassword ) throw new Error( "Invalid credentials" )
    
    return user
}

export const registerService = async (data: userType) => {
    const { id, name, email, password } = data
    console.log("password received:", password)
    const hashedPassword = await bcrypt.hash(password, 10)
    const userExists = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if( userExists ) throw new Error( "User already exists" )
    const user = await prisma.user.create({
        data: {
            id: id,
            name: name,
            email: email,
            password: hashedPassword
        }
    })

    return user
}