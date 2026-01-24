import express from "express";
import { prisma } from "@repo/db/client";

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/hdfcWebhook", async (req, res) => {
    //TODO: Add zod validation here?
    // TODO: HDFC bank should ideally send us a secret so we know this is sent by them
    // if the transaction status is processed, we should update the balance of the user
    // and the status of the transaction to success
    const paymentInformation = {
        token: req.body.token,
        userId: req.body.user_identifier,
        amount: req.body.amount,
    };

    try {
        await prisma.$transaction([
            prisma.balance.upsert({
                where: {
                    userId: Number(paymentInformation.userId),
                },
                update: {
                    amount: {
                        increment: Number(paymentInformation.amount),
                    },
                },
                create: {
                    userId: Number(paymentInformation.userId),
                    amount: Number(paymentInformation.amount),
                    locked: 0,
                },
            }),
            prisma.onRampTransaction.update({
                where: {
                    token: paymentInformation.token,
                },
                data: {
                    status: "Success",
                },
            }),
        ]);

        res.status(200).json({
            message: "Captured",
        });
    } catch (e) {
        console.error(e);
        res.status(411).json({
            message: "Error while processing webhook",
        });
    }
});

app.listen(PORT, () => {
    console.log(`Bank webhook server running on port ${PORT}`);
});
