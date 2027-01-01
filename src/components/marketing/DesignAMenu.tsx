"use client";

import Link from "next/link";
import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@ui-sdk/react/dialog";

const links = [
    { href: "/about", label: "About" },
    { href: "/impact", label: "Impact" },
    { href: "/events", label: "Events" },
    { href: "/contact", label: "Contact" },
];

export function DesignAMenu() {
    return (
        <Dialog>
            <DialogTrigger className="inline-flex min-h-11 items-center rounded-lg border border-[#14532D] px-4 font-semibold text-[#14532D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden">
                Menu
            </DialogTrigger>
            <DialogBackdrop className="fixed inset-0 z-50 bg-black/40" />
            <DialogContent className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,90vw)] flex-col bg-white p-6 shadow-xl md:hidden">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <DialogTitle className="text-xl font-bold text-[#111827]">Jenga365 menu</DialogTitle>
                        <DialogDescription className="mt-1 text-sm text-[#34423F]">Choose a public page.</DialogDescription>
                    </div>
                    <DialogClose className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-[#14532D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                        Close
                    </DialogClose>
                </div>
                <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} className="flex min-h-12 items-center border-b border-[#D8E2DB] font-medium text-[#111827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </DialogContent>
        </Dialog>
    );
}
