"use client";
import { Button } from "./button";

interface AppbarProps {
    user?: {
        name?: string | null;
    },
    // TODO: can u figure out what the type should be here?
    onSignin: any,
    onSignout: any
}

export const Appbar = ({
    user,
    onSignin,
    onSignout
}: AppbarProps) => {
    return (
        <div className="flex w-full items-center justify-between border-b px-4 py-4">
            <div className="text-lg font-bold">PayTM</div>
            <Button onClick={user ? onSignout : onSignin}>
                {user ? "Logout" : "Login"}
            </Button>
        </div>
    );

}