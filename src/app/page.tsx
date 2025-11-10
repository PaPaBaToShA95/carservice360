"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Wrench, Clock, Shield, Star, MapPin } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/Logo"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

// Мокові відгуки з правильним гендерним розподілом аватарів
const mockReviews = [
  {
    id: 1,
    name: "Andriy_Koval",
    avatar: "https://i.pravatar.cc/150?img=3", // Чоловічий аватар
    rating: 5,
    text: "Приїхав з проблемою в ходовій частині - стукало при проїзді нерівностей. Майстри за 2 години виявили зношені сайлентблоки, замінили їх та зробили розвал-сходження. Авто тепер їде як нове! Ціни приємно здивували - на 20% нижче ніж в офіційному дилері. Дякую за якісну роботу!",
    date: "2 тижні тому",
  },
  {
    id: 2,
    name: "Mariya_Petrova",
    avatar: "https://i.pravatar.cc/150?img=5", // Жіночий аватар
    rating: 5,
    text: "Зробили повне ТО на моєму Kia Sportage. Замінили всі фільтри, масло, перевірили гальма та підвіску. Дуже сподобалося що показали мені старі деталі та пояснили що саме було зношено. Персонал дуже ввічливий та терплячий - відповіли на всі мої питання. Обов'язково буду повертатися!",
    date: "1 місяць тому",
  },
  {
    id: 3,
    name: "Olex_Boiko",
    avatar: "https://i.pravatar.cc/150?img=7", // Чоловічий аватар
    rating: 5,
    text: "Ремонтували АКПП на Volkswagen Passat - авто не перемикалося на 4-ту передачу. Діагностика зайняла всього 30 хвилин, виявили проблему в соленоїді. Запропонували кілька варіантів запчастин - взяли б/в оригінал за 4500 грн, хоча в інтернеті знаходив від 6000. Робота зайняла 3 години, тепер коробка працює ідеально! Рекомендую цей сервіс!",
    date: "3 тижні тому",
  },
  {
    id: 4,
    name: "Ira_Shevchenko",
    avatar: "https://i.pravatar.cc/150?img=9", // Жіночий аватар
    rating: 5,
    text: "Приїхала на заміну масла в двигун, але потрапила в піковий час - чекала близько 40 хвилин. АЛЕ! Це того варте - майстер не просто замінив масло, а й безкоштовно перевірив рівень всіх технічних рідин, тиск в шинах та зробив візуальний огляд днища. Виявив підтік в системі охолодження - підтягнув хомути. Такого підходу я не зустрічала в інших сервісах! РЕКОМЕНДУЮ всім подругам!",
    date: "2 місяці тому",
  },
  {
    id: 5,
    name: "Sergiy_Ivanov",
    avatar: "https://i.pravatar.cc/150?img=11", // Чоловічий аватар
    rating: 5,
    text: "Найкраще СТО в місті Дніпрі, принаймні в районі Ігрені! Їздив до них вже 3 рази - робили заміну ременя ГРМ, ремонт стартера та щойно діагностику перед зимовим сезоном. Завжди чесні поради - коли треба міняти, а коли можна ще поїздити. Особлива подяка майстру Дімону - знає свою справу на 100% та завжди знає як вирішити найскладніші проблеми!",
    date: "1 тиждень тому",
  },
  {
    id: 6,
    name: "Natali_Tkach",
    avatar: "https://i.pravatar.cc/150?img=19", // Жіночий аватар
    rating: 5,
    text: "На моєму Renault Megana почав стукати двигун. Звернулася в Car Service 360 - провели повну діагностику, виявили проблему в клапанах. Майстер показав мені на камері що саме не так, пояснив варіанти ремонту. Вибрали комплексне рішення - регулювання клапанів + заміна роликів. Робота зайняла 1 день, тепер двигун працює абсолютно тихо. Профі своєї справи!",
    date: "3 місяці тому",
  },
  {
    id: 7,
    name: "Viktor_Melnik",
    avatar: "https://i.pravatar.cc/150?img=12", // Чоловічий аватар
    rating: 5,
    text: "Історія мого ремонту варта окремого відгуку! Приїхав з проблемою - при гальмуванні чути скрегіт і авто тягне вліво. Майстер вислухав мене, запитав коли з'явились симптоми та одразу сказав 'Це порваний гальмівний шланг з правого боку'. Я не повірив - думав буде довга діагностика. Але він мав рацію! За 10 хвилин знайшли порваний шланг, за 30 хвилин замінили. Поки чекав - запропонували кави. Вражений швидкістю та професіоналізмом!",
    date: "2 тижні тому",
  },
  {
    id: 8,
    name: "Yuliya_Kravets",
    avatar: "https://i.pravatar.cc/150?img=20", // Жіночий аватар
    rating: 5,
    text: "Обслуговування на високому рівні! Приїхала на планове ТО до свого Hyundai Tucson. Мені не просто замінили масло та фільтри - провели повну діагностику: перевірили гальмівні колодки, диски, рівень всіх рідин (тормозна, охолодження, гідропідсилювач), тиск в шинах, стан акумулятора. Виявили що треба долити рідину гідропідсилювача - зробили безкоштовно! В наявності були всі необхідні матеріали. Тепер знаю - тут дійсно піклуються про клієнта!",
    date: "1 місяць тому",
  },
  {
    id: 9,
    name: "Dmytro_Lysenko",
    avatar: "https://i.pravatar.cc/150?img=15", // Чоловічий аватар
    rating: 4,
    text: "Загалом сервіс дуже сподобався - робили заміну амортизаторів на Ford Focus. Якість роботи відмінна, майстри знають свою справу. Єдиний мінус - варто покращити систему запису. Довго добивався по телефону коли можна приїхати, в результаті приїхав без запису і чекав 1.5 години. Але сама робота виконана на високому рівні - після заміни амортизаторів зробили розвал-сходження, тепер авто їде ідеально.",
    date: "2 місяці тому",
  },
  {
    id: 10,
    name: "Tetiana_Savchuk",
    avatar: "https://i.pravatar.cc/150?img=21", // Жіночий аватар
    rating: 5,
    text: "Цей сервіс мене буквально врятував! Була у відрядженні в Дніпрі, а моя Skoda Octavia раптово почала глохнути на світлофорах. Знайшла Car Service 360 через Google Maps, подзвонила - мені сказали приїжджати негайно. Прийняли без запису, за 2 години виявили та усунули проблему з датчиком холостого ходу. Навіть пропонували завести по моїм справам поки авто було в процесі ремонту! Такого рівня сервісу я ще не бачила. ВЕЛИЧЕЗНА ПОДЯКА команді!",
    date: "3 тижні тому",
  },
  {
    id: 11,
    name: "Max_Goncharenko",
    avatar: "https://i.pravatar.cc/150?img=33", // Чоловічий аватар
    rating: 5,
    text: "Професійний підхід до кожного клієнта! Приїхав з проблемою кондиціонера - не холодив на повну потужність. Майстер не просто долив фреон, а провів повну перевірку системи: виявив мінімальну витіку в радіаторі, запропонував варіанти - тимчасове усунення або заміна. Обрали заміну, робота зайняла 4 години. Тепер кондиціонер працює краще ніж новий! Також порадили як правильно доглядати за системою. Ремонт виконали вчасно та якісно!",
    date: "2 тижні тому",
  },
  {
    id: 12,
    name: "Olga_Sydorenko",
    avatar: "https://i.pravatar.cc/150?img=36", // Жіночий аватар
    rating: 5,
    text: "Дуже вдячна майстрам за чесну діагностику! В іншому сервісі мені сказали що потрібна повна заміна гальмівних дисків та колодок за 8500 грн. Тут перевірили та сказали що диски ще на 70% живі, потрібно тільки замінити колодки за 2500 грн. Також безкоштовно підтягнули ручник та продихали гальмівну систему. Відчувається що тут не намагаються 'вичавити' гроші, а дійсно хочуть допомогти. Тепер тільки сюди!",
    date: "1 місяць тому",
  },
  {
    id: 13,
    name: "Roman_Koval",
    avatar: "https://i.pravatar.cc/150?img=17", // Чоловічий аватар
    rating: 5,
    text: "Відмінно відремонтували кондиціонер на моєму Toyota Camry! Система перестала холодити після зими. Майстер виявив засмічення дренажної системи та забитий сажею конденсер. Провели чищення, заправку, перевірку герметичності. Робота зайняла 3 години, тепер кондиціонер працює як новий. Особливо вразила чистота в боксі - все блищить, інструмент розкладений по місцях (на стільки це можливо в СТО). Професійний підхід від А до Я! Тепер влітку буде комфортно їздити!",
    date: "3 тижні тому",
  },
  {
    id: 14,
    name: "Kateryna_Moroz",
    avatar: "https://i.pravatar.cc/150?img=38", // Жіночий аватар
    rating: 5,
    text: "Зробили комплексне обслуговування мого Volkswagen Golf перед поїздкою в Карпати. Замінили масло, всі фільтри, перевірили гальма, підвіску, рідини, акумулятор, шини. Виявили слабке кріплення глушника - підтягнули. Під час поїздки авто працювало бездоганно! Дякую за турботу та професійний підхід. Тепер знаю - можна сміливо їхати в далекі поїздки після обслуговування тут!",
    date: "2 місяці тому",
  },
  {
    id: 15,
    name: "Artem_Pavlenko",
    avatar: "https://i.pravatar.cc/150?img=50", // Чоловічий аватар
    rating: 4,
    text: "Якісний ремонт системи охолодження на моєму BMW X5. Виявили течі в радіаторі, запропонували кілька варіантів - відремонтувати старий (2500 грн) або новий оригінал (8500 грн). Обрали ремонт - працює вже 2 місяці без проблем. Єдине побажання - варто розширити графік роботи, бо ввечері після 18:00 вже не приймають, а в суботу тільки до 14:00. Для тих хто працює до 18:00 - не дуже зручно. Але в цілому задоволений якістю роботи та ставленням персоналу.",
    date: "1 тиждень тому",
  },
  {
    id: 16,
    name: "Bogdan_Stepanenko",
    avatar: "https://i.pravatar.cc/150?img=28", // Чоловічий аватар
    rating: 5,
    text: "Робили чип-тюнінг моєї Audi A4 - хотів трохи більше потужності. Майстер детально пояснив всі нюанси, підібрали оптимальну програму. Результат перевершив очікування - +35 к.с., авто стала більш динамічною, при цьому витрата палива зменшилась на 0.8л/100км. Робота зайняла 2 години, надали гарантію. Професіонали високого рівня!",
    date: "3 дні тому",
  },
  {
    id: 17,
    name: "Anastasia_Vovk",
    avatar: "https://i.pravatar.cc/150?img=2", // Жіночий аватар
    rating: 5,
    text: "Приїхала з проблемою електрики - не працювали склопідйомники та дзеркала. Думала буде довго і дорого. Але майстер за 20 хвилин знайшов перегорілий запобіжник, замінив його (всього 50 грн!) і все запрацювало. Навіть не вірилося що так швидко і дешево! Дуже чесний підхід - могли б сказати що потрібна заміна блоку управління за тисячі, але зробили як для себе. ДЯКУЮ!",
    date: "2 тижні тому",
  }
]

export default function HomePage() {
  // Список послуг сервісу
  const services = [
    {
      icon: <Wrench className="w-8 h-8 text-primary" />,
      title: "Ремонт будь-якої складності",
      text: "Від дрібних поломок до капітального ремонту двигуна — ми повернемо вашому авто ідеальний стан.",
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Швидка діагностика",
      text: "Комп'ютерна діагностика всіх систем авто за 15 хвилин. Без черг і з поясненням результатів.",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Гарантія на роботи",
      text: "Ми впевнені у своїй якості — тому надаємо гарантію на всі види робіт та встановлені деталі.",
    },
  ]

  // Переваги сервісу
  const advantages = [
    "Досвідчені майстри з сертифікацією",
    "Сучасне обладнання для будь-яких авто",
    "Чесна діагностика без нав'язаних послуг",
    "Прозорі ціни та швидке обслуговування",
  ]

  return (
    <main className="text-center space-y-16 py-12 text-white">
      {/* Герой секція */}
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
            <Button className="bg-primary text-black hover:bg-[#FFD700cc] transition">Наші послуги</Button>
          </Link>
          <Link href="/directions">
            <Button variant="outline" className="border-primary text-primary hover:bg-[#FFD70022]">
              Як нас знайти
            </Button>
          </Link>
        </div>
      </section>

      <Separator className="bg-[#FFD70033] w-3/4 mx-auto" />

      {/* Секція послуг */}
      <section className="px-4">
        <h2 className="text-3xl font-semibold text-primary mb-8">Наші основні послуги</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service) => (
            <Card
              key={service.title}
              className="bg-[#0a0a0a] border border-[#FFD70033] shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_25px_rgba(255,215,0,0.25)] transition"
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

      {/* Секція відгуків з адаптивним слайдером */}
      <section className="px-4">
        <h2 className="text-3xl font-bold mb-8 text-center text-primary">Відгуки наших клієнтів</h2>
        <div className="max-w-4xl mx-auto">
          <Carousel className="w-full relative">
            {/* Контейнер для контенту слайдера */}
            <CarouselContent>
              {mockReviews.map((review) => (
                <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-[#111] border border-[#FFD70033] shadow-[0_0_20px_rgba(255,215,0,0.15)] p-4 h-full">
                    <div className="flex flex-col items-center text-center space-y-3">
                      {/* Аватар клієнта */}
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-12 h-12 rounded-full border border-[#FFD70066] object-cover"
                      />
                      {/* Ім'я клієнта */}
                      <h3 className="font-semibold text-base text-primary">{review.name}</h3>
                      {/* Дата відгуку */}
                      <p className="text-sm text-[#FFD70088]">{review.date}</p>
                      {/* Рейтинг зірочками */}
                      <div className="flex justify-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating
                              ? "fill-[#FFD700] text-[#FFD700]"
                              : "fill-gray-500 text-gray-500"
                              }`}
                          />
                        ))}
                      </div>
                      {/* Текст відгуку */}
                      <p className="text-[#fdfdfd] text-sm italic">{review.text}</p>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Адаптивні кнопки навігації */}
            <div className="hidden md:block">
              <CarouselPrevious className="absolute -left-12 top-1/2 transform -translate-y-1/2 border-[#FFD70055] hover:bg-[#FFD70022] bg-black" />
              <CarouselNext className="absolute -right-12 top-1/2 transform -translate-y-1/2 border-[#FFD70055] hover:bg-[#FFD70022] bg-black" />
            </div>

            {/* Мобільні кнопки - розташовані всередині контейнера */}
            <div className="flex justify-center gap-4 mt-6 md:hidden">
              <CarouselPrevious className="relative static border-[#FFD70055] hover:bg-[#FFD70022] bg-black" />
              <CarouselNext className="relative static border-[#FFD70055] hover:bg-[#FFD70022] bg-black" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Секція переваг */}
      <section className="py-12 px-4 border-t border-[#FFD70022]">
        <h2 className="text-3xl font-semibold text-primary mb-8">Чому саме Car Service 360?</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
          {advantages.map((adv) => (
            <div key={adv} className="flex items-start gap-3">
              <CheckCircle2 className="text-primary w-6 h-6 mt-1" />
              <p className="text-[#FFD700bb] text-base">{adv}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Секція контактів та заклику до дії */}
      <section className="text-center px-4 space-y-6">
        <Star className="mx-auto text-primary w-10 h-10" />
        <h2 className="text-3xl font-semibold text-primary">Готові довірити авто професіоналам?</h2>
        <p className="text-[#FFD700bb] max-w-xl mx-auto">
          Запишіться на діагностику або отримайте безкоштовну консультацію прямо зараз. Ми працюємо для вашого спокою — 7 днів на тиждень.
        </p>

        {/* Контактні телефони */}
        <div className="flex justify-center gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:+380970996787">
              <Button className="bg-primary text-black hover:bg-[#FFD700cc] w-full">+380970996787</Button>
            </a>
            <a href="tel:+380957423920">
              <Button variant="outline" className="border-primary text-primary hover:bg-[#FFD70022] w-full">
                +380957423920
              </Button>
            </a>
          </div>
        </div>

        {/* Адреса та маршрут */}
        <div className="flex flex-col items-center">
          <div className="flex justify-center items-center gap-2 text-[#FFD70099]">
            <MapPin className="w-4 h-4" />
            <span>м. Дніпро, вул. Автосервісна 12</span>
          </div>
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
      </section>
    </main>
  )
}