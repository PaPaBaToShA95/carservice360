"use client"

export default function DirectionsPage() {
    const handleNavigate = () => {
        window.open("https://www.google.com/maps/dir/?api=1&destination=CarService360+Kyiv", "_blank")
    }

    return (
        <section className="text-center space-y-6">
            <h1 className="text-3xl font-bold">Як доїхати до нас</h1>
            <p className="text-muted-foreground">
                Ми знаходимось за адресою: Київ, вул. Прикладна 123
            </p>
            <button
                onClick={handleNavigate}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
                Прокласти маршрут
            </button>
        </section>
    )
}
