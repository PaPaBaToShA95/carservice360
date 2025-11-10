"use client"

import { motion } from "framer-motion"

export default function Services() {
    const services = [
        {
            category: "Двигун", list: [
                { name: "Заміна моторної оливи та фільтра", price: "від 800 грн" },
                { name: "Діагностика двигуна (комп’ютерна)", price: "від 600 грн" },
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
            category: "Кондиціонер", list: [
                { name: "Заправка фреоном", price: "від 700 грн" },
                { name: "Очищення системи кондиціонування", price: "від 500 грн" },
                { name: "Заміна радіатора кондиціонера", price: "від 1200 грн" },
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
                        * Ціни вказані орієнтовно та можуть змінюватися в залежності від моделі авто, складності робіт і вартості запчастин.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-8 py-4 rounded-xl shadow-md transition-all"
                    >
                        Записатися на сервіс
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
