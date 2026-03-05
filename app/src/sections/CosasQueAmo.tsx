import { useEffect, useRef, useState } from 'react';
import { Heart, Star, Smile, Laugh, Shield, Sparkles } from 'lucide-react';

const cosasQueAmo = [
  {
    icono: Smile,
    texto: 'Amo tu sonrisa',
    descripcion: 'Esa sonrisa que ilumina cualquier habitación y me hace sentir en casa.',
  },
  {
    icono: Laugh,
    texto: 'Amo cuando te ríes',
    descripcion: 'Tu risa es mi sonido favorito en todo el mundo.',
  },
  {
    icono: Shield,
    texto: 'Amo tus lunarcitos',
    descripcion: 'Amo cada lunar que tienes en tu hermoso cuerpo en especial el que tienes en tu hermosos labios.',
  },
  {
    icono: Sparkles,
    texto: 'Amo que estés en mi vida',
    descripcion: 'Cada día contigo es un regalo que nunca dejaré de agradecer🫂❤️‍🩹.',
  },
];

export default function CosasQueAmo() {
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
            <Star className="text-rose-400" size={40} fill="currentColor" />
          </div>
          <h2 className="font-script text-4xl md:text-5xl gradient-text mb-4">
            Cosas que amo de ti
          </h2>
          <p className="text-gray-600 text-lg">
            Hay tantas razones por las que mi corazón te eligió
          </p>
        </div>

        {/* Grid de cosas que amo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cosasQueAmo.map((cosa, index) => {
            const Icono = cosa.icono;
            return (
              <div
                key={index}
                data-index={index}
                className={`glass rounded-3xl p-6 md:p-8 shadow-soft transition-all duration-700 hover:shadow-glow hover:scale-[1.02] ${
                  visibleItems.has(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 flex-shrink-0">
                    <Icono className="text-rose-500" size={28} />
                  </div>
                  <div>
                    <h3 className="font-script text-2xl text-rose-500 mb-2">
                      {cosa.texto}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {cosa.descripcion}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mensaje adicional */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            visibleItems.has(cosasQueAmo.length - 1)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass rounded-3xl p-8 inline-block shadow-soft">
            <div className="flex items-center justify-center gap-2 text-rose-500">
              <Heart size={20} fill="currentColor" />
              <span className="font-script text-2xl">
                Y amo todo lo que aún no he descubierto de ti
              </span>
              <Heart size={20} fill="currentColor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
