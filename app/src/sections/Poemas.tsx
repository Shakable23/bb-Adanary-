import { useEffect, useRef, useState } from 'react';
import { Heart, Quote } from 'lucide-react';

const poemas = [
  {
    titulo: 'Eres mi refugio',
    texto: `En tus ojos encuentro la paz
que el mundo me niega a veces.
En tu sonrisa descubro la razón
por la que cada día merece la pena.

Eres el susurro que calma mis miedos,
la luz que ilumina mis noches oscuras.
Contigo, hasta la distancia se hace pequeña,
porque nuestros corazones laten al unísono.`,
  },
  {
    titulo: 'Aunque estemos lejos',
    texto: `Los kilómetros no pueden medir
lo que siento por ti.
Cada pensamiento mío te encuentra,
cada latido tuyo me alcanza.

Cuando extraño tu abrazo,
cierro los ojos y te siento cerca.
Eres el amor que la distancia
no puede tocar, ni el tiempo borrar.`,
  },
  {
    titulo: 'Mi persona favorita',
    texto: `Eres la primera persona en la que pienso
al despertar, y la última antes de dormir.
Eres mi buenos días y mis buenas noches,
mi todo en este mundo tan grande.

No importa qué tan difícil sea el día,
saber que existes lo hace todo mejor.
Eres mi regalo más preciado,
mi amor, mi todo, mi persona favorita.`,
  },
];

export default function Poemas() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute('data-index') || '0');
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.3, rootMargin: '-50px' }
    );

    const items = sectionRef.current?.querySelectorAll('[data-index]');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Título de sección */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Quote className="text-rose-400" size={40} />
          </div>
          <h2 className="font-script text-4xl md:text-5xl gradient-text mb-4">
            Poema para ti
          </h2>
          <p className="text-gray-600 text-lg">
            Palabras que no alcanzan a describir todo lo que siento
          </p>
        </div>

        {/* Poemas */}
        <div className="space-y-8">
          {poemas.map((poema, index) => (
            <div
              key={index}
              data-index={index}
              className={`glass rounded-3xl p-8 md:p-10 shadow-soft transition-all duration-700 ${
                visibleItems.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart className="text-rose-400" size={24} fill="currentColor" />
                <h3 className="font-script text-2xl md:text-3xl text-rose-500">
                  {poema.titulo}
                </h3>
              </div>
              <pre className="font-poppins text-gray-700 whitespace-pre-wrap leading-relaxed text-base md:text-lg">
                {poema.texto}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
