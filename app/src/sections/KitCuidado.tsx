import { useEffect, useRef, useState } from 'react';
import { Coffee, Moon, Heart, Pill, Sparkles, Thermometer } from 'lucide-react';

const consejos = [
  {
    icono: Coffee,
    titulo: 'Toma algo caliente',
    descripcion: 'Un té, un chocolate caliente o tu bebida favorita. El calor te hará sentir mejor.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icono: Moon,
    titulo: 'Descansa',
    descripcion: 'Tu cuerpo necesita recuperarse. Duerme un poco si puedes, o solo recuéstate.',
    color: 'from-indigo-400 to-purple-500',
  },
  {
    icono: Heart,
    titulo: 'Imagina que te estoy abrazando',
    descripcion: 'Cierra los ojos y siente mi abrazo aunque esté lejos. Mi amor te rodea siempre.',
    color: 'from-rose-400 to-pink-500',
  },
  {
    icono: Pill,
    titulo: 'Si puedes, toma algo para el dolor',
    descripcion: 'No te olvides de cuidarte. Tu bienestar es lo más importante para mí.',
    color: 'from-teal-400 to-cyan-500',
  },
];

export default function KitCuidado() {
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
            <Thermometer className="text-rose-400" size={40} />
          </div>
          <h2 className="font-script text-4xl md:text-5xl gradient-text mb-4">
            Kit virtual de cuidado
          </h2>
          <p className="text-gray-600 text-lg">
            Pequeños recordatorios para que te sientas mejor
          </p>
        </div>

        {/* Grid de consejos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {consejos.map((consejo, index) => {
            const Icono = consejo.icono;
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
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${consejo.color} flex-shrink-0`}>
                    <Icono className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-script text-2xl text-gray-800 mb-2">
                      {consejo.titulo}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {consejo.descripcion}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mensaje final */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            visibleItems.has(consejos.length - 1)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass rounded-3xl p-8 md:p-10 shadow-soft">
            <div className="flex justify-center mb-4">
              <Sparkles className="text-rose-400" size={32} />
            </div>
            <p className="font-script text-2xl md:text-3xl text-rose-500 mb-4">
              Recuerda que estoy aquí para ti
            </p>
            <p className="text-gray-700 text-lg leading-relaxed max-w-xl mx-auto">
              Aunque no pueda estar físicamente a tu lado en este momento,
              mi amor te acompaña en cada instante. Eres fuerte, eres valiente,
              y pronto estaremos juntos de nuevo.
            </p>
            <div className="flex justify-center items-center gap-2 mt-6 text-rose-500">
              <Heart size={20} fill="currentColor" className="animate-pulse" />
              <span className="font-script text-xl">Te quiero infinito</span>
              <Heart size={20} fill="currentColor" className="animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
