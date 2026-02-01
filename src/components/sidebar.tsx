"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Film,
    CreditCard,
    User,
    LogOut,
    Video
} from "lucide-react";
import { SignOutButton, UserButton } from "@clerk/nextjs";

const routes = [
    {
        label: "Series",
        icon: LayoutDashboard,
        href: "/dashboard",
        color: "text-sky-500",
    },
    {
        label: "Video History",
        icon: Film,
        href: "/dashboard/history",
        color: "text-violet-500",
    },
    {
        label: "Billing",
        icon: CreditCard,
        href: "/dashboard/billing",
        color: "text-pink-700",
    },
    {
        label: "Account",
        icon: User,
        href: "/dashboard/account",
        color: "text-orange-700",
    },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-[#111827] text-white">
            <div className="px-3 py-2 flex-1">
                <Link href="/dashboard" className="flex items-center pl-3 mb-14">
                    <div className="relative w-8 h-8 mr-4">
                        <Video className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold">EmpireVideo</h1>
                </Link>
                <div className="space-y-1">
                    {routes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            className={cn(
                                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                                pathname === route.href
                                    ? "text-white bg-white/10"
                                    : "text-zinc-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                {route.label}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <div className="px-3 py-2">
                <div className="space-y-1">
                    <div className="flex items-center p-3 w-full text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition cursor-pointer">
                        <UserButton afterSignOutUrl="/" />
                        <span className="ml-3 text-sm font-medium">Manage Account</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
