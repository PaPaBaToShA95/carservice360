"use client"

import { motion } from "framer-motion"
import { useState, FormEvent, ChangeEvent } from "react"

interface FormData {
    name: string
    phone: string
    date: string
    reason: string
    model: string
}

interface Errors {
    name?: string
    phone?: string
    date?: string
    reason?: string
    model?: string
}

export default function Services() {
    const [open, setOpen] = useState(false)
    const [form, setForm] = useState<FormData>({
        name: "",
        phone: "+380",
        reason: "",
        model: "",
        date: "",
    })
    const [errors, setErrors] = useState<Errors>({})
    const [submitted, setSubmitted] = useState(false)
    const [status, setStatus] = useState("")

    const services = [
        {
            category: "Двигун", list: [
                { name: "Заміна моторної оливи та фільтра", price: "від 800 грн" },
                { name: "Діагностика двигуна (комп'ютерна)", price: "від 600 грн" },
                { name: "Заміна ременя ГРМ", price: "від 2500 грн" },
                { name: "Очищення дросельної заслінки", price: "від 700 грн" },
                { name: "Ремонт або заміна помпи", price: "від 1200 грн" },
            ]
        },
        {
            category: "Ходова частина", list: [
                { name: "Заміна амортизаторів", price: "від 1000 грн" },
                { name: "Заміна кульових опор", price: "від 800 грн" },
                { name: "Ремонт підвіски", price: "від 1200 грн" },
                { name: "Регулювання розвалу-сходження", price: "від 900 грн" },
                { name: "Перевірка стану підвіски", price: "від 400 грн" },
            ]
        },
        {
            category: "Гальмівна система", list: [
                { name: "Заміна гальмівних колодок", price: "від 700 грн" },
                { name: "Заміна гальмівних дисків", price: "від 1000 грн" },
                { name: "Прокачування гальмівної системи", price: "від 600 грн" },
                { name: "Ремонт супортів", price: "від 800 грн" },
            ]
        },
        {
            category: "Електроніка та акумулятор", list: [
                { name: "Діагностика електросистеми", price: "від 600 грн" },
                { name: "Перевірка та зарядка АКБ", price: "від 300 грн" },
                { name: "Заміна генератора або стартера", price: "від 1500 грн" },
                { name: "Ремонт проводки", price: "від 800 грн" },
            ]
        },
        {
            category: "Інше", list: [
                { name: "Повна діагностика авто перед покупкою", price: "від 1000 грн" },
                { name: "Заміна свічок запалювання", price: "від 400 грн" },
                { name: "Заміна фільтра салону / повітряного", price: "від 300 грн" },
                { name: "Промивання паливної системи", price: "від 800 грн" },
                { name: "Заміна ламп або блоків освітлення", price: "від 200 грн" },
            ]
        },
    ]

    const validateForm = (): Errors => {
        const newErrors: Errors = {}

        // Ім'я
        const nameRegex = /^[a-zA-Zа-яА-ЯёЁЇїІіЄєҐґ\s'-]+$/
        if (!form.name.trim()) newErrors.name = "Вкажіть ім'я"
        else if (form.name.length < 2) newErrors.name = "Занадто коротке ім'я"
        else if (!nameRegex.test(form.name)) newErrors.name = "Ім'я має містити лише літери"

        // Телефон
        const phoneRegex = /^\+380\d{9}$/
        if (!form.phone.trim()) newErrors.phone = "Вкажіть номер телефону"
        else if (!phoneRegex.test(form.phone))
            newErrors.phone = "Номер має бути у форматі +380XXXXXXXXX"

        // Причина
        if (!form.reason.trim()) newErrors.reason = "Вкажіть що вас турбує"

        // Модель
        if (!form.model.trim()) newErrors.model = "Вкажіть марку та модель авто"

        // Дата
        if (!form.date.trim()) newErrors.date = "Оберіть дату та час"

        return newErrors
    }

    const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value
        // Залишаємо лише цифри після +380
        value = value.replace(/[^\d+]/g, "")
        if (!value.startsWith("+380")) value = "+380"
        if (value.length > 13) value = value.slice(0, 13)
        setForm({ ...form, phone: value })
    }

    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value
        // Лише літери, пробіли та дефіси
        value = value.replace(/[^a-zA-Zа-яА-ЯёЁЇїІіЄєҐґ\s'-]/g, "")
        setForm({ ...form, name: value })
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const validationErrors = validateForm()
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0) {
            setSubmitted(true)
            setStatus("Надсилання...")

            try {
                const res = await fetch("/api/send-message", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                })
                const data = await res.json()
                if (data.ok) {
                    setStatus("✅ Повідомлення надіслано!")
                    setForm({ name: "", phone: "+380", reason: "", model: "", date: "" })
                    setTimeout(() => {
                        setOpen(false)
                        setSubmitted(false)
                        setStatus("")
                    }, 1500)
                } else {
                    setStatus("❌ Помилка при надсиланні")
                    setSubmitted(false)
                }
            } catch {
                setStatus("⚠️ Сервер недоступний")
                setSubmitted(false)
            }
        }
    }

    return (
        <section className="min-h-screen text-white py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-bold text-center mb-12"
                >
                    Послуги та ціни
                </motion.h1>

                {services.map((block, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="mb-12"
                    >
                        <h2 className="text-2xl font-semibold text-yellow-400 mb-4 border-l-4 border-yellow-400 pl-3">
                            {block.category}
                        </h2>
                        <div className="overflow-x-auto rounded-2xl bg-neutral-900 shadow-lg">
                            <table className="w-full border-collapse text-sm md:text-base">
                                <thead className="bg-neutral-800 text-gray-300 uppercase tracking-wide">
                                    <tr>
                                        <th className="py-4 px-6 text-left">Послуга</th>
                                        <th className="py-4 px-6 text-right">Орієнтовна ціна</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {block.list.map((service, i) => (
                                        <tr
                                            key={i}
                                            className="border-b border-neutral-800 hover:bg-neutral-800/70 transition-colors"
                                        >
                                            <td className="py-4 px-6 text-gray-200">{service.name}</td>
                                            <td className="py-4 px-6 text-right text-yellow-400 font-medium">
                                                {service.price}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                ))}

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-16"
                >
                    <p className="text-gray-400 text-sm md:text-base mb-6">
                        * Ціни вказані орієнтовно та можуть змінюватися залежно від моделі авто, складності робіт і вартості запчастин.
                    </p>
                    <button
                        onClick={() => setOpen(true)}
                        className="inline-block bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-8 py-4 rounded-xl shadow-md transition-all"
                    >
                        Запис на сервіс
                    </button>
                </motion.div>

                {open && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-neutral-900 rounded-2xl p-6 w-full max-w-md shadow-xl relative"
                        >
                            <button
                                onClick={() => setOpen(false)}
                                className="absolute top-3 right-4 text-gray-400 hover:text-white text-2xl"
                            >
                                ×
                            </button>
                            <h3 className="text-xl font-bold mb-6 text-yellow-400">
                                Залишити заявку
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-neutral-300">
                                        Ваше ім`я *
                                    </label>
                                    <input
                                        className={`w-full p-3 rounded-lg bg-neutral-800 border ${errors.name ? "border-red-500" : "border-neutral-700"
                                            } text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all`}
                                        value={form.name}
                                        onChange={handleNameChange}
                                        required
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm">{errors.name}</p>
                                    )}
                                </div>

                                {/* ТЕЛЕФОН */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-neutral-300">
                                        Номер телефону *
                                    </label>
                                    <input
                                        className={`w-full p-3 rounded-lg bg-neutral-800 border ${errors.phone ? "border-red-500" : "border-neutral-700"
                                            } text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all`}
                                        value={form.phone}
                                        onChange={handlePhoneChange}
                                        required
                                    />
                                    <p className="text-xs text-neutral-400">
                                        Формат: +380XXXXXXXXX
                                    </p>
                                    {errors.phone && (
                                        <p className="text-red-500 text-sm">{errors.phone}</p>
                                    )}
                                </div>

                                {/* ПОСЛУГА */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-neutral-300">
                                        Що вас турбує? *
                                    </label>
                                    <input
                                        className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
                                        value={form.reason}
                                        onChange={(e) => setForm({ ...form, reason: e.target.value })}
                                        placeholder="Опишіть, яку послугу ви бажаєте"
                                    />
                                </div>
                                {/* МОДЕЛЬ АВТО */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-neutral-300">
                                        Марка та модель авто *
                                    </label>
                                    <input
                                        className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
                                        value={form.model}
                                        onChange={(e) => setForm({ ...form, model: e.target.value })}
                                        placeholder="Вкажіть марку та модель вашого авто"
                                    />
                                </div>
                                {/* ДАТА */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-neutral-300">
                                        Дата та час *
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="datetime-local"
                                            className={`w-full p-3 rounded-lg bg-neutral-800 border ${errors.date ? "border-red-500" : "border-neutral-700"
                                                } text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm md:text-base appearance-none [color-scheme:dark]`}
                                            value={form.date}
                                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                                            required
                                        />
                                    </div>
                                    {errors.date && (
                                        <p className="text-red-500 text-sm">{errors.date}</p>
                                    )}
                                </div>

                                {/* КНОПКА */}
                                <button
                                    type="submit"
                                    disabled={submitted}
                                    className={`w-full font-semibold py-3 rounded-lg transition mt-4 ${submitted
                                        ? "bg-neutral-700 text-neutral-400 cursor-not-allowed"
                                        : "bg-yellow-500 hover:bg-yellow-400 text-black"
                                        }`}
                                >
                                    {submitted ? "Надсилається..." : "Надіслати"}
                                </button>
                            </form>

                            <p className="text-center text-sm text-gray-400 mt-3">{status}</p>
                        </motion.div>
                    </div>
                )}
            </div>
        </section>
    )
}