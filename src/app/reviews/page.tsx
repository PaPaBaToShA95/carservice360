"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { useEffect, useState } from "react"

export default function ReviewsPage() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => setLoading(false), 1500)
    }, [])

    return (
        <section>
            <h1 className="text-3xl font-bold mb-6 text-center">Відгуки з Google Maps</h1>
            {loading ? (
                <div className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </div>
            ) : (
                <iframe
                    src="https://www.google.com/maps/embed?pb=YOUR_PLACE_ID"
                    className="w-full h-[500px] border rounded-xl"
                    loading="lazy"
                />
            )}
        </section>
    )
}
