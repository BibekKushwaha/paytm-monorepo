import { NextResponse } from "next/server"
import { prisma } from "@repo/db/client";


export const GET = async () => {
    const user = await prisma.user.create({
        data: {
            email: "asd",
            name: "adsads",
            password: "adsads",
            number: "1234567890"
        }
    })
    return NextResponse.json({
        message: "hi there", user
    })
}