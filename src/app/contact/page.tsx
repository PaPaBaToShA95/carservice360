"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
    const [sent, setSent] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSent(true)
    }

    return (
        <section className="max-w-md mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-center">Зворотній зв’язок</h1>
            {sent ? (
                <p className="text-center text-green-600">Дякуємо! Ваше повідомлення відправлено.</p>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input placeholder="Ваше ім’я" required />
                    <Input type="email" placeholder="Ваш email" required />
                    <Textarea placeholder="Ваше повідомлення..." required />
                    <Button type="submit" className="w-full">Надіслати</Button>
                </form>
            )}
        </section>
    )
}
