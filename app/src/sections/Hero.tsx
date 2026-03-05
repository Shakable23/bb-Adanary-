import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-12 relative">
      {/* Decoración de fondo */}
      <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '0s' }}>
        <Sparkles className="text-pink-300/60" size={32} />
      </div>
      <div className="absolute top-40 right-16 animate-float" style={{ animationDelay: '1s' }}>
        <Heart className="text-rose-300/50" size={28} fill="currentColor" />
      </div>
      <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: '2s' }}>
        <Heart className="text-pink-200/50" size={24} fill="currentColor" />
      </div>

      <div
        className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Título principal */}
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <Heart
              className="text-rose-400 animate-heartbeat"
              size={64}
              fill="currentColor"
            />
          </div>
          <h1 className="font-script text-5xl md:text-6xl lg:text-7xl gradient-text mb-4">
            Para cuando no te sientas bien
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300 mx-auto rounded-full" />
        </div>

        {/* Mensaje romántico */}
        <div className="glass rounded-3xl p-8 md:p-10 shadow-soft">
          <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
            Mi amor, sé que a veces los días pueden ser difíciles y que no estar cerca de ti
            en esos momentos me duele más de lo que puedo expresar.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
            Pero quiero que sepas que aunque estemos lejos,{' '}
            <span className="text-rose-500 font-medium">mi corazón está contigo</span> en cada
            segundo. Ojalá pudiera estar ahí para cuidarte, abrazarte y hacer que todo esté
            mejor.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
            Esta página es mi forma de estar a tu lado, de recordarte cuánto te quiero y de
            darte un poquito de amor cuando más lo necesitas.
          </p>
          <div className="flex justify-center items-center gap-2 text-rose-500">
            <Heart size={20} fill="currentColor" />
            <span className="font-script text-2xl">Te quiero mucho</span>
            <Heart size={20} fill="currentColor" />
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="mt-12 animate-bounce">
          <p className="text-pink-400 text-sm mb-2">Desliza para ver más</p>
          <div className="w-6 h-10 border-2 border-pink-300 rounded-full mx-auto flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-pink-400 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
