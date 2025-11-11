"use client"
import {  MapPin } from "lucide-react"

export default function DirectionsPage() {
    const handleNavigate = () => {
        window.open("https://www.google.com/maps/dir/?api=1&destination=CarService360+Kyiv", "_blank")
    }

    return (
        <section className="text-center space-y-6">
            <h1 className="text-3xl font-bold">Як доїхати до нас</h1>
            
            <div className="flex flex-col items-center">
                <div className="flex justify-center items-center gap-2 text-[#FFD70099]">
                    <MapPin className="w-4 h-4" />
                    <span>м. Дніпро, вул. Академіка Корольова 26</span>
                </div>
                <div className="mt-8 w-full  h-128">
                    <iframe
                        title="CarService360 Location"
                        src="https://www.google.com/maps?q=48.49583693853549,35.19668624477479&z=15&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>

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
    )
}
