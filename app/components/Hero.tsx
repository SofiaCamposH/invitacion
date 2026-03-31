'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsBreaking(true);
    // Esperamos a que el sello se rompa para deslizar el sobre hacia abajo
    setTimeout(() => {
      setIsOpen(true);
    }, 700);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-stone-50 overflow-hidden perspective-1000">
      
      {/* FONDO DE PÉTALOS */}
      <div className="absolute inset-0 opacity-20 z-0">
        <Image src="/images/background-petals.png" alt="Pétalos" fill className="object-cover" />
      </div>

      {/* CONTENIDO FINAL (La invitación real que está detrás del sobre) */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 z-0
        ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <h3 className="text-xl tracking-widest uppercase mb-4 text-red-900/70">¡Nos casamos!</h3>
        <h1 className="text-7xl md:text-9xl font-serif text-red-950">Jaz & Kike</h1>
        <p className="mt-6 text-2xl text-stone-600 italic">25 de Abril, 2026</p>
      </div>

      {/* EL SOBRE (Desaparece deslizándose hacia abajo) */}
      <div className={`transition-all duration-1000 ease-in-out z-10 ${isOpen ? 'translate-y-[100vh] opacity-0 pointer-events-none' : ''}`}>
        <div className="relative group cursor-pointer hover:scale-105 transition-transform" onClick={handleOpen}>

          {/* Base del sobre */}
          <div className="relative bg-white p-2 shadow-2xl border border-stone-200 w-[340px] md:w-[600px] h-[260px] md:h-[400px]">
            
            {/* Texto frontal del sobre */}
            <div className="flex flex-col items-center justify-center h-full pt-16 md:pt-32">
              <p className="text-[10px] md:text-sm uppercase tracking-widest text-stone-500">
                Una invitación para celebrar el amor
              </p>
              <h1 className="text-5xl md:text-6xl font-serif text-red-950 mt-4">
                Jaz & Kike
              </h1>
              <p className="text-xs text-stone-400 mt-6 md:mt-10">Haz clic en el sello para abrir</p>
            </div>

            {/* SOLAPA SUPERIOR (Gira hacia arriba) */}
            <div
              className={`absolute top-0 left-0 w-full h-[130px] md:h-[200px] bg-stone-100 origin-top transition-transform duration-700
              ${isBreaking ? 'rotate-x-180' : ''}`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden' // Oculta la solapa al girar
              }}
            />

            {/* SELLO ENTERO */}
            {!isBreaking && (
              <div className="absolute top-[130px] md:top-[200px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-28 md:h-28 z-30 drop-shadow-lg">
                <Image src="/images/sello-rosa.png" alt="Sello" fill className="object-contain" />
              </div>
            )}

            {/* MITADES DEL SELLO ROMPIÉNDOSE */}
            {isBreaking && (
              <>
                <div className="absolute top-[130px] md:top-[200px] left-1/2 -translate-x-[100%] -translate-y-1/2 w-12 h-24 md:w-14 md:h-28 z-30 animate-[breakLeft_0.7s_forwards]">
                  <Image src="/images/sello-rosa.png" alt="Sello Roto" fill className="object-cover object-left" />
                </div>
                <div className="absolute top-[130px] md:top-[200px] left-1/2 translate-x-[0%] -translate-y-1/2 w-12 h-24 md:w-14 md:h-28 z-30 animate-[breakRight_0.7s_forwards]">
                  <Image src="/images/sello-rosa.png" alt="Sello Roto" fill className="object-cover object-right" />
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}