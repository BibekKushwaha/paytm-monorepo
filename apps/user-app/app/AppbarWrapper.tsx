"use client";

import dynamic from "next/dynamic";

const AppbarClient = dynamic(() => import("./appbarclient").then(mod => ({ default: mod.AppbarClient })), { ssr: false });

export function AppbarWrapper() {
    return <AppbarClient />;
}