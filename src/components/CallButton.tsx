"use client"

import { useState } from "react"
import { Phone, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function CallButton() {
    const [open, setOpen] = useState(false)

    const phoneNumbers = [
        { label: "Київстар", number: "+380970996787" },
        { label: "Vodafone", number: "+380957423920" },
    ]

    return (
        <>
            {/* Floating button */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-18 right-5 bg-yellow-500 text-black p-4 rounded-full shadow-xl md:hidden hover:bg-yellow-400 transition-all duration-200"
            >
                <Phone className="w-6 h-6" />
            </button>

            {/* Modal */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-zinc-900 text-yellow-400 rounded-2xl p-6 w-80 relative shadow-2xl"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                        >
                            <button
                                onClick={() => setOpen(false)}
                                className="absolute top-3 right-3 text-yellow-400 hover:text-yellow-300"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <h2 className="text-lg font-semibold mb-4 text-center">
                                Зв&apos;язок з майстром
                            </h2>
                            <div className="space-y-3">
                                {phoneNumbers.map((p) => (
                                    <a
                                        key={p.number}
                                        href={`tel:${p.number}`}
                                        className="block w-full text-center bg-yellow-500 text-black py-2 rounded-lg font-medium hover:bg-yellow-400 transition-colors"
                                    >
                                        {p.label}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
