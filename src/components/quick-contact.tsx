'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Phone, Loader2 } from 'lucide-react';

export function QuickContact() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    // Відкрити/закрити
    const openModal = () => setIsOpen(true);
    const closeModal = () => {
        setIsOpen(false);
        setMessage(null);
    };

    // Закриття при кліку поза модалкою
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                closeModal();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    // Відправка форми
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage(null);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name') as string,
            phone: formData.get('phone') as string,
        };

        try {
            const response = await fetch('/api/send-message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (result.ok) {
                setMessage({
                    type: 'success',
                    text: '✅ Дякуємо! Ми передзвонимо вам найближчим часом.',
                });
                (e.target as HTMLFormElement).reset();
                setTimeout(() => closeModal(), 2500);
            } else {
                throw new Error(result.error || 'Помилка відправки');
            }
        } catch (error) {
            console.error('Помилка:', error);
            setMessage({
                type: 'error',
                text: '❌ Не вдалося відправити. Спробуйте ще раз.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Плаваюча кнопка */}
            <Button
                onClick={openModal}
                className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black transition-transform hover:scale-110 duration-300"
                size="icon"
            >
                <Phone className="h-6 w-6" />
                <span className="sr-only">Замовити дзвінок</span>
            </Button>

            {/* Модальне вікно */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

                    <div
                        ref={modalRef}
                        className="relative w-full max-w-md mx-4 animate-in fade-in zoom-in duration-200"
                    >
                        <Card className="relative border border-neutral-700 bg-neutral-900/90 text-white shadow-xl backdrop-blur-lg">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-xl font-semibold text-yellow-400">
                                    Залиште ваш номер і ми вам обов’язково зателефонуємо
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={closeModal}
                                    className="h-8 w-8 rounded-full text-neutral-400 hover:text-white"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </CardHeader>

                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-neutral-300">Ваше ім’я *</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            placeholder="Введіть ім’я"
                                            required
                                            disabled={isLoading}
                                            className="bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 focus:ring-yellow-500 focus:border-yellow-500"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="text-neutral-300">Номер телефону *</Label>
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+380 (XX) XXX-XX-XX"
                                            required
                                            disabled={isLoading}
                                            className="bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 focus:ring-yellow-500 focus:border-yellow-500"
                                        />
                                    </div>

                                    {message && (
                                        <div
                                            className={`p-3 rounded-md text-sm border ${message.type === 'success'
                                                ? 'bg-green-100/10 border-green-500 text-green-400'
                                                : 'bg-red-100/10 border-red-500 text-red-400'
                                                }`}
                                        >
                                            {message.text}
                                        </div>
                                    )}

                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold rounded-lg transition-all duration-300"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Відправка...
                                            </>
                                        ) : (
                                            'Передзвоніть мені'
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </>
    );
}
