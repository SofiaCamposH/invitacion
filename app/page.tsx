'use client';

import { useState, useEffect, Fragment, useRef } from 'react';
import Image from 'next/image';

// ─── PALETA: vino #8b0000 · dorado #c9a96e · crema #fdfbf9 · crema oscura #f7f2ea

// ─── FONDO DE PÉTALOS (Unificado y Fijo) ─────────────────────────────────────
function PetalsBg() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', opacity: 0.12, zIndex: -1, pointerEvents: 'none' }}>
      <Image src="/images/background-petals.png" alt="" fill style={{ objectFit: 'cover' }} priority />
    </div>
  );
}

// ─── DIVIDER DECORATIVO ───────────────────────────────────────────────────────
function Divider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 24 }}>
      <div style={{ width: 64, height: 1, background: 'rgba(201,169,110,0.4)' }} />
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5Z" fill="rgba(201,169,110,0.7)" />
      </svg>
      <div style={{ width: 64, height: 1, background: 'rgba(201,169,110,0.4)' }} />
    </div>
  );
}


// ─── CONTADOR ─────────────────────────────────────────────────────────────────
// ─── CONTADOR ─────────────────────────────────────────────────────────────────
function Contador() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = new Date('2026-04-25T20:00:00').getTime() - Date.now();
      if (diff <= 0) return { dias: 0, horas: 0, minutos: 0, segundos: 0 };
      return {
        dias: Math.floor(diff / 86400000),
        horas: Math.floor((diff / 3600000) % 24),
        minutos: Math.floor((diff / 60000) % 60),
        segundos: Math.floor((diff / 1000) % 60),
      };
    };
    setMounted(true);
    setTime(calc());
    const t = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(t);
  }, []);

  const units = [
    { label: 'Días',     value: time.dias },
    { label: 'Horas',    value: time.horas },
    { label: 'Minutos',  value: time.minutos },
    { label: 'Segundos', value: time.segundos },
  ];

  return (
    <section style={{ position: 'relative', padding: '80px 24px', textAlign: 'center', zIndex: 1 }}>
      <Divider />
      
      {/* FECHA Y HORA AGREGADAS AQUÍ */}
      <h2 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(32px, 6vw, 42px)', color: '#8b0000', marginBottom: 4 }}>
        25 de Abril, 2026
      </h2>
      <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a96e', marginBottom: 48 }}>
        A las 8:00 PM
      </p>

      {/* TEXTO DE FALTAN */}
      <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(139,0,0,0.55)', marginBottom: 8 }}>
        Faltan
      </p>
      <h3 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(24px,4vw,32px)', color: '#8b0000', marginBottom: 40 }}>
        para nuestra boda
      </h3>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(12px,4vw,48px)', flexWrap: 'wrap' }}>
        {units.map(({ label, value }) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 'clamp(72px,18vw,108px)', height: 'clamp(72px,18vw,108px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(201,169,110,0.35)',
              background: 'rgba(255,255,255,0.85)',
              boxShadow: '0 4px 20px rgba(139,0,0,0.06)',
            }}>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px,7vw,46px)', color: '#8b0000', fontWeight: 400, fontVariantNumeric: 'tabular-nums' }}>
                {mounted ? String(value).padStart(2, '0') : '--'}
              </span>
            </div>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#a89880' }}>
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── NUESTRA HISTORIA (Más compacta) ──────────────────────────────────────────
function NuestraHistoria() {
  return (
    <section style={{ position: 'relative', padding: '64px 24px', textAlign: 'center', zIndex: 1, background: 'rgba(247, 242, 234, 0.5)' }}>
      <div style={{ maxWidth: 660, margin: '0 auto' }}>
        <Divider />
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(24px,5vw,36px)', color: '#8b0000', marginBottom: 24 }}>
          Nuestra historia
        </h2>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 'clamp(17px,2.5vw,20px)', color: '#5c524a', lineHeight: 1.8, marginBottom: 24 }}>
          "Todo comenzó con una coincidencia que cambió nuestras vidas. Hoy, con el corazón lleno de alegría, estamos listos para dar el siguiente gran paso en nuestras vidas. No podríamos imaginar este momento sin tener a las personas que más queremos acompañándonos."
        </p>
        <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 16, color: '#c9a96e' }}>
          — Jazmín & Enrique
        </p>
      </div>
    </section>
  );
}

// ─── LOS NOVIOS (Estilo Retrato, nombres apilados) ─────────────
function LosNovios() {
  return (
    <section style={{ position: 'relative', padding: '80px 24px', textAlign: 'center', zIndex: 1 }}>
      <Divider />
      <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(139,0,0,0.55)', marginBottom: 12 }}>
        Con todo nuestro amor
      </p>

      {/* Contenedor Flex vertical */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 32 }}>

        {/* NOMBRES APILADOS CON EL "&" EN MEDIO */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(20px, 4.5vw, 26px)', color: '#8b0000', margin: 0, lineHeight: 1.1 }}>
            Monica Jazmín Serna Sánchez
          </h3>
          
          <span style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(24px, 5vw, 32px)', color: '#c9a96e', lineHeight: 1 }}>
            &
          </span>
          
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(20px, 4.5vw, 26px)', color: '#8b0000', margin: 0, lineHeight: 1.1 }}>
            Luis Enrique Castro Zacarías
          </h3>
        </div>

        {/* EL OBJETO FOTO (RETRATO Y MARCO DELGADO) */}
        <div style={{
          background: '#fff',
          padding: '6px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.06), 0 1px 4px rgba(139,0,0,0.03)',
          borderRadius: '2px',
          width: 'min(300px, 75vw)', 
          aspectRatio: '3 / 4',
          transform: 'rotate(-2deg)',
          transition: 'transform 0.3s ease',
          cursor: 'pointer',
          display: 'flex',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'rotate(-2deg) scale(1)'}
        >
          {/* CONTENEDOR DE LA IMAGEN */}
          <div style={{
            position: 'relative',
            flex: 1, 
            overflow: 'hidden',
            border: '1px solid #f0f0f0',
          }}>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(201,169,110,0.4)', background: '#f8f8f8' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
              </div>
              <Image src="/images/nosotros.jpg" alt="Jazmín y Enrique" fill style={{ objectFit: 'cover', zIndex: 2 }} />
          </div>
        </div>
      </div>
    </section>
  );
}
// ─── NUESTROS PAPÁS ───────────────────────────────────────────────────────────
function NuestrosPapas() {
  const familias = [
    { nombre: 'Jazmín', mama: 'Julia Yamel Sánchez López', papa: 'Daniel Serna Moncivaiz' },
    { nombre: 'Enrique', mama: 'María Guadalupe Zacarías Reyna', papa: 'Luis Enrique Castro Guzmán' },
  ];

  return (
    <section style={{ position: 'relative', padding: '80px 24px', textAlign: 'center', zIndex: 1, background: 'rgba(247, 242, 234, 0.5)' }}>
      <Divider />
      <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(139,0,0,0.55)', marginBottom: 12 }}>
        Con la bendición de
      </p>
      <h2 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(28px,5vw,44px)', color: '#8b0000', marginBottom: 64 }}>
        Nuestros papás
      </h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'clamp(32px,8vw,96px)', maxWidth: 820, margin: '0 auto' }}>
        {familias.map((f) => (
          <div key={f.nombre} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 1, background: 'rgba(201,169,110,0.5)' }} />
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 12, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#c9a96e', marginBottom: 4 }}>
              Familia de {f.nombre}
            </p>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, color: '#4a3f38', lineHeight: 1.6 }}>{f.mama}</p>
            <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 16, color: '#c9a96e' }}>&</p>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, color: '#4a3f38', lineHeight: 1.6 }}>{f.papa}</p>
            <div style={{ width: 40, height: 1, background: 'rgba(201,169,110,0.5)', marginTop: 4 }} />
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── MAPA ─────────────────────────────────────────────────────────────────────
function Mapa() {
  return (
    <section style={{ position: 'relative', padding: '80px 24px', textAlign: 'center', zIndex: 1 }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <Divider />
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(139,0,0,0.55)', marginBottom: 12 }}>
          ¿Cómo llegar?
        </p>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(28px,5vw,44px)', color: '#8b0000', marginBottom: 8 }}>
          El lugar
        </h2>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 20, color: '#7a6e65', marginBottom: 48 }}>
          Villa Ángeles Salón de Eventos
        </p>

        <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%', height: 0, border: '1px solid rgba(201,169,110,0.25)', boxShadow: '0 8px 40px rgba(139,0,0,0.07)', marginBottom: 32 }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.5!2d-102.29600000000001!3d21.88180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8429eebc49aa3009%3A0xeb1e99c7c8d70cd7!2sVilla%20%C3%81ngeles%20Sal%C3%B3n%20De%20Eventos!5e0!3m2!1ses!2smx!4v1680000000000!5m2!1ses!2smx"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Villa Ángeles Salón de Eventos"
          />
        </div>

        <a
          href="https://maps.app.goo.gl/E7Q46VF2V1FLgxtAA"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 32px', border: '1px solid rgba(139,0,0,0.3)', color: '#8b0000', fontFamily: 'Cormorant Garamond, serif', fontSize: 14, letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.3s ease', background: 'rgba(255,255,255,0.8)' }}
          onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = '#8b0000'; el.style.color = '#fff'; }}
          onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'rgba(255,255,255,0.8)'; el.style.color = '#8b0000'; }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          Ver en Google Maps
        </a>
      </div>
    </section>
  );
}

// ─── CONFIRMAR ASISTENCIA ─────────────────────────────────────────────────────
function ConfirmarAsistencia() {
  const phone = '524494921409';
  const message = encodeURIComponent('Hola, confirmo mi asistencia a la boda de Jaz & Kike 🌹');

  return (
    <section style={{ position: 'relative', padding: '96px 24px 80px', background: '#8b0000', textAlign: 'center', overflow: 'hidden', zIndex: 1 }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.07, zIndex: 0, pointerEvents: 'none' }}>
        <Image src="/images/background-petals.png" alt="" fill style={{ objectFit: 'cover' }} />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 32 }}>
          <div style={{ width: 64, height: 1, background: 'rgba(201,169,110,0.4)' }} />
          <svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5Z" fill="rgba(201,169,110,0.6)" /></svg>
          <div style={{ width: 64, height: 1, background: 'rgba(201,169,110,0.4)' }} />
        </div>

        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
          Te esperamos
        </p>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(28px,5vw,46px)', color: '#fff', marginBottom: 12 }}>
          Confirma tu asistencia
        </h2>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 18, color: 'rgba(255,255,255,0.65)', margin: '0 auto 48px', maxWidth: 420 }}>
          Por favor confírmanos antes del{' '}
          <span style={{ color: '#e8c98a' }}>10 de Abril, 2026</span>
        </p>

        <a
          href={`https://wa.me/${phone}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 36px', background: '#fff', color: '#8b0000', fontFamily: 'Cormorant Garamond, serif', fontSize: 15, letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.15)', transition: 'background 0.3s ease' }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#fdfbf9'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#fff'; }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
          </svg>
          Confirmar por WhatsApp
        </a>

        <div style={{ marginTop: 64, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 26, color: 'rgba(255,255,255,0.8)', marginBottom: 8 }}>
            Jazmín & Enrique
          </p>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>
            25 · 04 · 2026 | 8:00 PM
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── HERO / SOBRE ─────────────────────────────────────────────────────────────
// Agregamos onEnvelopeClick a las propiedades que recibe
function Hero({ onOpen, onScrollManual, onEnvelopeClick }: { onOpen?: () => void, onScrollManual?: () => void, onEnvelopeClick?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);

  const handleOpen = () => {
    if (isOpen || isBreaking) return;
    
    // 🎵 AQUÍ DISPARAMOS LA MÚSICA AL INSTANTE DEL CLIC 🎵
    if (onEnvelopeClick) onEnvelopeClick(); 
    
    setIsBreaking(true);
    setTimeout(() => {
      setIsOpen(true);
      if (onOpen) onOpen(); 
    }, 700);
  };

  return (
    <section style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', perspective: '1000px', zIndex: 10 }}>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        zIndex: 0, textAlign: 'center', padding: '2rem',
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none',
        transition: 'opacity 1s ease',
      }}>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(139,0,0,0.65)', marginBottom: 16, fontWeight: 300 }}>
          ¡Nos casamos!
        </p>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(52px, 12vw, 96px)', color: '#8b0000', margin: '0 0 16px', lineHeight: 1 }}>
          Jaz & Kike
        </h1>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 22, color: '#7a706a' }}>
          25 de Abril, 2026 <span style={{ margin: '0 8px', color: '#c9a96e' }}>|</span> 8:00 PM
        </p>
        
        <div 
          onClick={onScrollManual}
          style={{ 
            marginTop: 32, fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', 
            color: 'rgba(139,0,0,0.6)', fontFamily: 'Cormorant Garamond, serif', 
            animation: 'bounce 2s infinite', cursor: 'pointer', padding: '10px'
          }}
        >
          ↓ Continúa
        </div>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 10,
        transform: isOpen ? 'translateY(100%)' : 'translateY(0)',
        opacity: isOpen ? 0 : 1,
        pointerEvents: isOpen ? 'none' : 'auto',
        transition: 'transform 1s ease, opacity 0.8s ease',
      }}>
        <div
          style={{ cursor: 'pointer', transition: 'transform 0.5s ease' }}
          onClick={handleOpen}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.03)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)'; }}
        >
          <div style={{ position: 'relative', background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.12)', borderRadius: 2, width: 'min(580px, 88vw)', height: 'min(420px, 62vw)', minHeight: 260 }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '52%',
              background: '#faf7f2',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transformOrigin: 'top center',
              transform: isBreaking ? 'rotateX(180deg)' : 'rotateX(0deg)',
              transition: 'transform 0.7s cubic-bezier(0.4,0,0.2,1)',
              backfaceVisibility: 'hidden',
              zIndex: 5,
              filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.07))',
            }} />

            {!isBreaking && (
              <div style={{ position: 'absolute', top: '48%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 30 }}>
                <Image src="/images/sello.png" alt="Sello" width={100} height={100} style={{ objectFit: 'contain' }} priority />
              </div>
            )}

            {isBreaking && (
              <>
                <div style={{ position: 'absolute', top: '48%', left: '50%', transform: 'translate(-100%, -50%)', width: 50, height: 100, zIndex: 30, overflow: 'hidden', animation: 'breakLeft 0.7s forwards' }}>
                  <Image src="/images/sello.png" alt="" width={100} height={100} style={{ objectFit: 'cover', objectPosition: 'left' }} />
                </div>
                <div style={{ position: 'absolute', top: '48%', left: '50%', transform: 'translate(0, -50%)', width: 50, height: 100, zIndex: 30, overflow: 'hidden', animation: 'breakRight 0.7s forwards' }}>
                  <Image src="/images/sello.png" alt="" width={100} height={100} style={{ objectFit: 'cover', objectPosition: 'right' }} />
                </div>
              </>
            )}

            <div style={{ position: 'absolute', bottom: '14%', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 4, pointerEvents: 'none' }}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#8b0000', marginBottom: 8 }}>¡Nos casamos!</p>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(26px, 6vw, 52px)', color: '#8b0000', margin: 0, lineHeight: 1.1 }}>
                Jazmín & Enrique
              </h1>
            </div>
          </div>

          {!isBreaking && (
            <p style={{ textAlign: 'center', marginTop: 14, fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(139,0,0,0.45)', fontFamily: 'Cormorant Garamond, serif', animation: 'pulse 2s infinite' }}>
              Haz clic para abrir
            </p>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes breakLeft  { 0% { transform: translate(-100%,-50%) rotate(0deg);   opacity:1; } 100% { transform: translate(-170%,-60%) rotate(-30deg); opacity:0; } }
        @keyframes breakRight { 0% { transform: translate(0,-50%)    rotate(0deg);   opacity:1; } 100% { transform: translate(70%,-60%)  rotate(30deg);  opacity:0; } }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
        @keyframes pulse  { 0%,100%{opacity:0.45} 50%{opacity:0.9} }
      `}</style>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Page() {
  const detallesRef = useRef<HTMLDivElement>(null);
  
  // 1. Creamos la referencia para el audio
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const [isOpened, setIsOpened] = useState(false);

  // 2. Función para reproducir el audio de forma segura
  const playAudio = () => {
    if (audioRef.current) {
      // El catch evita que la consola se llene de errores si un navegador muy estricto lo bloquea
      audioRef.current.play().catch(error => console.log("Audio bloqueado:", error));
    }
  };

  const handleAutoScroll = () => {
    setIsOpened(true); 
    setTimeout(() => {
      detallesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1500);
  };

  const handleManualScroll = () => {
    setIsOpened(true);
    playAudio(); // Por si bajan manual sin haber abierto el sobre
    detallesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main style={{ 
      position: 'relative',
      height: isOpened ? 'auto' : '100vh', 
      overflow: isOpened ? 'visible' : 'hidden',
    }}>
      <PetalsBg />
      
      {/* 3. Etiqueta HTML de audio oculta con loop (para que se repita) */}
      <audio ref={audioRef} src="/audio/cancion.mp3" loop preload="auto" />
      
      {/* 4. Pasamos la función playAudio a onEnvelopeClick */}
      <Hero 
        onOpen={handleAutoScroll} 
        onScrollManual={handleManualScroll} 
        onEnvelopeClick={playAudio} 
      />
      
      <div ref={detallesRef}>
        <Contador />
        <NuestraHistoria />
        <LosNovios />
        <NuestrosPapas />
        <Mapa />
        <ConfirmarAsistencia />
      </div>
    </main>
  );
}