"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function Header() {
    const [open, setOpen] = useState(false)

    const links = [
        { href: "/", label: "Головна" },
        { href: "/price", label: "Послуги та ціни" },
        { href: "/directions", label: "Як доїхати" },
        { href: "/contact", label: "Контакти" },
    ]

    return (
        <header className="bg-background border-b border-[#FFD70033] sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center p-4">
                <Link
                    href="/"
                    className="font-bold text-2xl text-primary hover:opacity-80 transition-opacity flex items-center gap-2"
                >
                    Car Service 360
                </Link>

                {/* Desktop navigation */}
                <nav className="hidden md:flex gap-6">
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className="text-foreground hover:text-primary transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Burger button with animation */}
                <motion.button
                    onClick={() => setOpen(!open)}
                    whileTap={{ scale: 0.9 }}
                    animate={{ rotate: open ? 90 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="md:hidden text-primary focus:outline-none"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                >
                    <motion.div
                        key={open ? "x" : "menu"}
                        initial={{ opacity: 0, rotate: -90 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: 90 }}
                        transition={{ duration: 0.2 }}
                    >
                        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </motion.div>
                </motion.button>
            </div>

            {/* Mobile menu with smooth slide-down animation */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden bg-black border-t border-[#FFD70033] overflow-hidden"
                    >
                        <nav className="flex flex-col p-4 space-y-3">
                            {links.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    className="text-primary text-lg hover:opacity-80 transition-opacity"
                                >
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
