"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Mail, Clock, MapPin, Phone, Send } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800)
        return () => clearTimeout(timer)
    }, [])

    return (
        <section className="max-w-4xl mx-auto space-y-8 p-6">
            <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl font-bold text-center text-yellow-300 mb-4"
            >
                Контакти CarService360
            </motion.h1>

            {loading ? (
                <div className="space-y-4">
                    <Skeleton className="h-20 w-full rounded-xl" />
                    <Skeleton className="h-20 w-full rounded-xl" />
                    <Skeleton className="h-20 w-full rounded-xl" />
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Телефони та месенджери */}
                    <Card className="bg-neutral-900 border-neutral-800 text-neutral-100 shadow-lg">
                        <CardContent className="p-6 space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
                            <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                                <Phone className="w-5 h-5 text-yellow-500" /> Телефони
                            </h2>

                            <div className="space-y-3 w-full">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                    <span className="text-lg">+380-97-099-67-87</span>
                                    <div className="flex justify-center md:justify-end gap-3">
                                        <Link
                                            href="https://t.me/+380970996787"
                                            target="_blank"
                                            className="hover:text-blue-400 transition"
                                        >
                                            <Send className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="viber://chat?number=+380970996787"
                                            target="_blank"
                                            className="hover:text-purple-400 transition"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                            >
                                                <path d="M12.5 2C7.81 2 4 5.81 4 10.5c0 1.9.66 3.64 1.76 5.03L5 21l5.69-1.49A8.46 8.46 0 0 0 12.5 19c4.69 0 8.5-3.81 8.5-8.5S17.19 2 12.5 2zm0 15.5c-.83 0-1.64-.1-2.41-.31l-.53-.14-.52.14L7 18l.81-2.18-.34-.44A6.42 6.42 0 0 1 6 10.5C6 6.91 8.91 4 12.5 4S19 6.91 19 10.5 16.09 17.5 12.5 17.5z" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                    <span className="text-lg">+380-95-742-39-20</span>
                                    <div className="flex justify-center md:justify-end gap-3">
                                        <Link
                                            href="https://t.me/+380957423920"
                                            target="_blank"
                                            className="hover:text-blue-400 transition"
                                        >
                                            <Send className="w-5 h-5" />
                                        </Link>
                                        <Link
                                            href="viber://chat?number=+380957423920"
                                            target="_blank"
                                            className="hover:text-purple-400 transition"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                            >
                                                <path d="M12.5 2C7.81 2 4 5.81 4 10.5c0 1.9.66 3.64 1.76 5.03L5 21l5.69-1.49A8.46 8.46 0 0 0 12.5 19c4.69 0 8.5-3.81 8.5-8.5S17.19 2 12.5 2zm0 15.5c-.83 0-1.64-.1-2.41-.31l-.53-.14-.52.14L7 18l.81-2.18-.34-.44A6.42 6.42 0 0 1 6 10.5C6 6.91 8.91 4 12.5 4S19 6.91 19 10.5 16.09 17.5 12.5 17.5z" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Графік роботи */}
                    <Card className="bg-neutral-900 border-neutral-800 text-neutral-100 shadow-lg">
                        <CardContent className="p-6 space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <Clock className="w-5 h-5 text-yellow-500" /> Графік роботи
                            </h2>
                            <ul className="space-y-1 text-neutral-300">
                                <li>Пн–Пт: 08:00 – 19:00</li>
                                <li>Сб: 09:00 – 17:00</li>
                                <li>Нд: вихідний</li>
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Адреса */}
                    <Card className="md:col-span-2 bg-neutral-900 border-neutral-800 text-neutral-100 shadow-lg flex justify-center">
                        <CardContent className="p-6">
                            <h2 className="text-xl font-semibold mb-3 flex justify-center gap-2">
                                <MapPin className="w-5 h-5 text-yellow-500" /> Наша адреса
                            </h2>
                            <p className="text-xl text-yellow-500 flex justify-center text-center">
                                м. Дніпро, вул. Академіка Корольова, 26
                            </p>
                            <div className="flex flex-col items-center">
                                <button
                                    onClick={() => {
                                        const lat = 48.49583693853549
                                        const lng = 35.19668624477479
                                        const wazeUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`
                                        window.open(wazeUrl, "_blank")
                                    }}
                                    className="flex justify-center items-center gap-2 mt-2 text-[#FFD700] hover:text-[#FFD700cc] transition-colors cursor-pointer"
                                >
                                    <MapPin className="w-4 h-4" />
                                    <span className="underline">Прокласти маршрут</span>
                                </button>
                            </div>
                            <p className="mt-4 text-sm text-neutral-500 flex justify-center text-center">
                                Детальна мапа — на сторінці “Як доїхати”
                            </p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </section>
    )
}
