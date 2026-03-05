import { useEffect, useRef, useState } from 'react';
import { Music, Play, Heart } from 'lucide-react';

const canciones = [
  {
    titulo: 'Labios Rotos',
    artista: 'Zoé',
    spotifyUrl: 'https://open.spotify.com/track/0Ojn2P3UnXxFmzvrq5izSO',
    descripcion: 'Porque tu amor me cura todo',
  },
  {
    titulo: 'Love',
    artista: 'León Larregui',
    spotifyUrl: 'https://open.spotify.com/track/0Ojn2P3UnXxFmzvrq5izSO',
    descripcion: 'La palabra que mejor nos define',
  },
  {
    titulo: 'Soñé',
    artista: 'Zoé',
    spotifyUrl: 'https://open.spotify.com/track/0Ojn2P3UnXxFmzvrq5izSO',
    descripcion: 'Porque soñar contigo es mi lugar favorito',
  },
  {
    titulo: 'Millionaire',
    artista: 'Kevin Kaarl',
    descripcion: 'Contigo me siento el más afortunado',
    youtubeUrl: 'https://www.youtube.com/watch?v=3Uo0JtP0M5k',
  },
];

export default function Canciones() {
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
            <Music className="text-rose-400" size={40} />
          </div>
          <h2 className="font-script text-4xl md:text-5xl gradient-text mb-4">
            Canción para ti
          </h2>
          <p className="text-gray-600 text-lg">
            Cada canción me recuerda a nosotros
          </p>
        </div>

        {/* Lista de canciones */}
        <div className="space-y-4">
          {canciones.map((cancion, index) => (
            <div
              key={index}
              data-index={index}
              className={`glass rounded-2xl p-5 md:p-6 shadow-soft transition-all duration-700 hover:shadow-glow ${
                visibleItems.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 md:gap-6">
                {/* Icono de música */}
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Music className="text-white" size={28} />
                </div>

                {/* Info de la canción */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-script text-xl md:text-2xl text-gray-800 truncate">
                    {cancion.titulo}
                  </h3>
                  <p className="text-rose-500 font-medium">{cancion.artista}</p>
                  <p className="text-gray-500 text-sm mt-1">{cancion.descripcion}</p>
                </div>

                {/* Botón de reproducir */}
                <a
                  href={cancion.spotifyUrl || cancion.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 md:p-4 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-500 transition-colors flex-shrink-0"
                  aria-label={`Escuchar ${cancion.titulo}`}
                >
                  <Play size={20} fill="currentColor" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Mensaje */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            visibleItems.has(canciones.length - 1)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass rounded-3xl p-6 inline-flex items-center gap-3 shadow-soft">
            <Heart className="text-rose-400 animate-pulse" size={24} fill="currentColor" />
            <p className="text-gray-700">
              Escúchalas y piensa en mí, como yo pienso en ti al escucharlas
            </p>
            <Heart className="text-rose-400 animate-pulse" size={24} fill="currentColor" />
          </div>
        </div>
      </div>
    </section>
  );
}
