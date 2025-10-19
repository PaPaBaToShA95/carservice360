"use client"

import Image from "next/image"
import "./logo.css" // підключимо CSS окремо для надійності

export function Logo() {
    return (
        <div className="logo-wrapper relative w-[200px] h-[200px] mx-auto">
            <Image
                src="/logo.svg"
                alt="Logo"
                width={200}
                height={200}
                className="logo-image"
                priority
            />
        </div>
    )
}
