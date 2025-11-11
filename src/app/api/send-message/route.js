import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const {
            name = "—",
            phone = "—",
            reason = "",
            model = "",
            date = "",
            service = "",
        } = body;

        const token = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = "-1003211822285";

        // Визначаємо тип запиту
        const isCallback = !reason && !model && !service && !date;

        // Формуємо повідомлення
        const message = isCallback
            ? `
📞 <b>ЗАПИТ НА ЗВОРОТНІЙ ДЗВІНОК</b>
👤 Ім'я: ${name}
📱 Телефон: ${phone}
⏰ Час запиту: ${new Date().toLocaleString("uk-UA")}

🔄 <b>ПЕРЕДЗВОНІТЬ КЛІЄНТУ!</b> 
            `.trim()
            : `
🧰 <b>НОВИЙ ЗАПИС НА СТО</b>
👤 Ім'я: ${name}
📱 Телефон: ${phone}
🚗 Модель авто: ${model || "—"}
💬 Причина звернення: ${reason || "—"}
📅 Дата запису: ${date || new Date().toLocaleString("uk-UA")}

✅ <b>ПЕРЕВІРТЕ ЗАПИС У ГРАФІКУ</b>
            `.trim();

        // Надсилаємо в Telegram
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: "HTML",
            }),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.description || "Telegram API error");
        }

        return NextResponse.json({ ok: true, data });
    } catch (err) {
        console.error("Error sending to Telegram:", err);
        return NextResponse.json(
            { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
            { status: 500 }
        );
    }
}
