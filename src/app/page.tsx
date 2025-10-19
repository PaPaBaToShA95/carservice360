"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Wrench, Clock, Star, Shield, MapPin } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/Logo"

export default function HomePage() {
  const services = [
    {
      icon: <Wrench className="w-8 h-8 text-primary" />,
      title: "Ремонт будь-якої складності",
      text: "Від дрібних поломок до капітального ремонту двигуна — ми повернемо вашому авто ідеальний стан.",
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Швидка діагностика",
      text: "Комп’ютерна діагностика всіх систем авто за 15 хвилин. Без черг і з поясненням результатів.",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Гарантія на роботи",
      text: "Ми впевнені у своїй якості — тому надаємо гарантію на всі види робіт та встановлені деталі.",
    },
  ]

  const advantages = [
    "Досвідчені майстри з сертифікацією",
    "Сучасне обладнання для будь-яких авто",
    "Чесна діагностика без нав’язаних послуг",
    "Прозорі ціни та швидке обслуговування",
  ]

  return (
    <main className="text-center space-y-16 py-12">
      {/* HERO */}
      <section className="space-y-8 px-4">
        <div className="flex justify-center">
          <Logo />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
          Car Service 360 — сервіс, який піклується про ваше авто
        </h1>

        <p className="text-lg text-[#FFD700cc] max-w-3xl mx-auto">
          Комплексне обслуговування автомобілів будь-яких марок. Ми поєднали технології, досвід і чесність, щоб ваш автомобіль завжди був у відмінному стані.
        </p>

        <div className="flex justify-center gap-4 flex-wrap mt-4">
          <Link href="/services">
            <Button className="bg-primary text-black hover:bg-[#FFD700cc] transition">
              Наші послуги
            </Button>
          </Link>
          <Link href="/directions">
            <Button variant="outline" className="border-primary text-primary hover:bg-[#FFD70022]">
              Як нас знайти
            </Button>
          </Link>
        </div>
      </section>

      <Separator className="bg-[#FFD70033] w-3/4 mx-auto" />

      {/* SERVICES */}
      <section className="px-4">
        <h2 className="text-3xl font-semibold text-primary mb-8">Наші основні послуги</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service) => (
            <Card
              key={service.title}
              className="bg-black border border-[#FFD70033] shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_25px_rgba(255,215,0,0.25)] transition"
            >
              <CardHeader>
                <div className="flex justify-center mb-3">{service.icon}</div>
                <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#FFD700aa]">{service.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className=" py-12 px-4 border-t border-[#FFD70022]">
        <h2 className="text-3xl font-semibold text-primary mb-8">
          Чому саме Car Service 360?
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
          {advantages.map((adv) => (
            <div key={adv} className="flex items-start gap-3">
              <CheckCircle2 className="text-primary w-6 h-6 mt-1" />
              <p className="text-[#FFD700bb] text-base">{adv}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="text-center px-4 space-y-6">
        <Star className="mx-auto text-primary w-10 h-10" />
        <h2 className="text-3xl font-semibold text-primary">
          Готові довірити авто професіоналам?
        </h2>
        <p className="text-[#FFD700bb] max-w-xl mx-auto">
          Запишіться на діагностику або отримайте безкоштовну консультацію прямо зараз.
          Ми працюємо для вашого спокою — 7 днів на тиждень.
        </p>

        <div className="flex justify-center gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:+380970996787">
              <Button className="bg-primary text-black hover:bg-[#FFD700cc] w-full">
                +380970996787
              </Button>
            </a>

            <a href="tel:+380957423920">
              <Button variant="outline" className="border-primary text-primary hover:bg-[#FFD70022] w-full">
                +380957423920
              </Button>
            </a>
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 mt-4 text-[#FFD70099]">
          <MapPin className="w-4 h-4" />
          <span>м. Дніпро, вул. Автосервісна 12</span>
        </div>
      </section>
    </main>
  )
}
