"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NavMenu() {
    const [open, setOpen] = useState(false)

    const links = [
        { href: "/", label: "Головна" },
        { href: "/reviews", label: "Послуги та ціни" },
        { href: "/directions", label: "Як доїхати" },
        { href: "/contact", label: "Контакти" },
    ]

    return (
        <nav className="relative">
            {/* Desktop */}
            <ul className="hidden md:flex items-center gap-6">
                {links.map(({ href, label }) => (
                    <li key={href}>
                        <Link href={href} className="text-sm font-medium hover:text-primary transition">
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>

            {/* Mobile */}
            <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
            >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>

            {open && (
                <ul className="absolute top-10 left-0 bg-white shadow-lg border rounded-xl p-4 space-y-3 w-44 md:hidden animate-in fade-in-50">
                    {links.map(({ href, label }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                onClick={() => setOpen(false)}
                                className="block text-sm font-medium hover:text-primary"
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    )
}
