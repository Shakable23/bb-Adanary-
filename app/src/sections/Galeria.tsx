import { useEffect, useRef, useState } from 'react';
import { Heart, Camera, ChevronLeft, ChevronRight } from 'lucide-react';

const fotos = [
  {
    src: '/images/12964.jpg',
    descripcion: 'Ese abrazo que lo cura todo',
  },
  {
    src: '/images/13297.jpg',
    descripcion: 'Nuestros momentos en el espejo',
  },
  {
    src: '/images/13296.jpg',
    descripcion: 'Nuestra promesa de amor',
  },
];

export default function Galeria() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % fotos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + fotos.length) % fotos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section ref={sectionRef} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Título de sección */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex justify-center mb-4">
            <Camera className="text-rose-400" size={40} />
          </div>
          <h2 className="font-script text-4xl md:text-5xl gradient-text mb-4">
            Nuestros momentos
          </h2>
          <p className="text-gray-600 text-lg">
            Cada foto guarda un pedacito de nuestro amor
          </p>
        </div>

        {/* Galería */}
        <div
          className={`relative transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Contenedor de imagen */}
          <div className="glass rounded-3xl p-4 md:p-6 shadow-soft overflow-hidden">
            <div className="relative aspect-[3/4] md:aspect-[4/5] rounded-2xl overflow-hidden bg-pink-50">
              {fotos.map((foto, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-500 ${
                    index === currentIndex
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                >
                  <img
                    src={foto.src}
                    alt={foto.descripcion}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Overlay con descripción */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                <div className="flex items-center gap-2 text-white">
                  <Heart size={18} fill="currentColor" className="text-rose-400" />
                  <p className="text-sm md:text-base font-medium">
                    {fotos[currentIndex].descripcion}
                  </p>
                </div>
              </div>
            </div>

            {/* Controles */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-500 transition-colors"
                aria-label="Foto anterior"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Indicadores */}
              <div className="flex gap-2">
                {fotos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex
                        ? 'bg-rose-500 w-8'
                        : 'bg-rose-200 hover:bg-rose-300'
                    }`}
                    aria-label={`Ir a foto ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-3 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-500 transition-colors"
                aria-label="Siguiente foto"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Contador */}
            <p className="text-center text-gray-500 text-sm mt-4">
              {currentIndex + 1} / {fotos.length}
            </p>
          </div>

          {/* Decoración */}
          <div className="absolute -top-4 -right-4 text-rose-300 animate-float">
            <Heart size={32} fill="currentColor" />
          </div>
          <div className="absolute -bottom-4 -left-4 text-pink-300 animate-float" style={{ animationDelay: '1s' }}>
            <Heart size={28} fill="currentColor" />
          </div>
        </div>

        {/* Miniaturas */}
        <div
          className={`flex justify-center gap-3 mt-8 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {fotos.map((foto, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all ${
                index === currentIndex
                  ? 'border-rose-500 ring-2 ring-rose-200'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={foto.src}
                alt={`Miniatura ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
