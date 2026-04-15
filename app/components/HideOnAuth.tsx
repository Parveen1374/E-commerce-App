"use client";

import { usePathname } from "next/navigation";

export default function HideOnAuth({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const authRoutes = ['/login', '/register'];
    if (pathname && authRoutes.includes(pathname)) {
        return null;
    }

    return <>{children}</>;
}
