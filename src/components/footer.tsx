

export function Footer() {
    return (
        <footer className="bg-black border-t border-[#FFD70033] py-6 mt-10">
            <div className="container mx-auto text-center text-sm text-[#FFD70099]">
                © {new Date().getFullYear()}{" "}
                <span className="text-primary font-semibold">CarService360</span>.
                Усі права захищено. <p className="mt-2">Powered by <a href="https://t.me/PaPaBaToShA">Oleksiy Ermantraut</a></p>
            </div>
        </footer>
    )
}
