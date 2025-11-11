import "./globals.css"
import { Inter } from "next/font/google"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { QuickContact } from '@/components/quick-contact';


const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "CarService360 | СТО повного циклу",
  description: "Якісне обслуговування автомобілів у зручному форматі 360°",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">{children}</main>
        <QuickContact />
        <Footer />
   
      </body>
    </html>
  )
}
