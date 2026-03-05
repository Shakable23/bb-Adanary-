import { useEffect, useRef, useState } from 'react';
import { Clock, Calendar, Heart } from 'lucide-react';

interface TimeLeft {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

function calcularTiempoHastaViernes(): TimeLeft {
  const ahora = new Date();
  const diaSemana = ahora.getDay(); // 0 = Domingo, 1 = Lunes, ..., 5 = Viernes, 6 = Sábado

  let diasHastaViernes: number;

  if (diaSemana === 5) {
    // Es viernes
    diasHastaViernes = 0;
  } else if (diaSemana === 6) {
    // Es sábado
    diasHastaViernes = 6;
  } else if (diaSemana === 0) {
    // Es domingo
    diasHastaViernes = 5;
  } else {
    // Lunes a jueves
    diasHastaViernes = 5 - diaSemana;
  }

  const proximoViernes = new Date(ahora);
  proximoViernes.setDate(ahora.getDate() + diasHastaViernes);
  proximoViernes.setHours(0, 0, 0, 0);

  // Si ya pasó la medianoche del viernes, calcular para el siguiente viernes
  if (diasHastaViernes === 0 && ahora.getHours() >= 0) {
    proximoViernes.setDate(proximoViernes.getDate() + 7);
  }

  const diferencia = proximoViernes.getTime() - ahora.getTime();

  return {
    dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutos: Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60)),
    segundos: Math.floor((diferencia % (1000 * 60)) / 1000),
  };
}

export default function CuentaRegresiva() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calcularTiempoHastaViernes());
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcularTiempoHastaViernes());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const esViernes = timeLeft.dias === 0 && timeLeft.horas === 0 && timeLeft.minutos === 0 && timeLeft.segundos === 0;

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
            <Calendar className="text-rose-400" size={40} />
          </div>
          <h2 className="font-script text-4xl md:text-5xl gradient-text mb-4">
            Cuenta regresiva
          </h2>
          <p className="text-gray-600 text-lg">
            Para cuando nos volvamos a ver
          </p>
        </div>

        {/* Contador */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {esViernes ? (
            <div className="glass rounded-3xl p-10 md:p-16 shadow-glow text-center">
              <div className="flex justify-center mb-6">
                <Heart className="text-rose-500 animate-heartbeat" size={64} fill="currentColor" />
              </div>
              <h3 className="font-script text-3xl md:text-4xl text-rose-500 mb-4">
                ¡Es viernes!
              </h3>
              <p className="text-xl text-gray-700">
                Hoy nos vemos mi amor
              </p>
            </div>
          ) : (
            <div className="glass rounded-3xl p-8 md:p-12 shadow-soft">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {/* Días */}
                <div className="text-center">
                  <div className="bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl p-4 md:p-6 mb-3">
                    <span className="text-4xl md:text-5xl font-bold text-white">
                      {String(timeLeft.dias).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-gray-600 font-medium">Días</p>
                </div>

                {/* Horas */}
                <div className="text-center">
                  <div className="bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl p-4 md:p-6 mb-3">
                    <span className="text-4xl md:text-5xl font-bold text-white">
                      {String(timeLeft.horas).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-gray-600 font-medium">Horas</p>
                </div>

                {/* Minutos */}
                <div className="text-center">
                  <div className="bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl p-4 md:p-6 mb-3">
                    <span className="text-4xl md:text-5xl font-bold text-white">
                      {String(timeLeft.minutos).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-gray-600 font-medium">Minutos</p>
                </div>

                {/* Segundos */}
                <div className="text-center">
                  <div className="bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl p-4 md:p-6 mb-3">
                    <span className="text-4xl md:text-5xl font-bold text-white">
                      {String(timeLeft.segundos).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-gray-600 font-medium">Segundos</p>
                </div>
              </div>

              {/* Mensaje */}
              <div className="mt-8 text-center">
                <p className="text-gray-600 text-lg">
                  {timeLeft.dias === 0 ? (
                    <span className="text-rose-500 font-medium">
                      ¡Casi llegamos! Mañana nos vemos
                    </span>
                  ) : timeLeft.dias === 1 ? (
                    <span className="text-rose-500 font-medium">
                      Solo falta un día para estar juntos de nuevo
                    </span>
                  ) : (
                    <span>
                      Falta poco para el próximo <span className="text-rose-500 font-medium">viernes</span>
                    </span>
                  )}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Mensaje adicional */}
        <div
          className={`mt-8 text-center transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass rounded-2xl p-6 inline-flex items-center gap-3 shadow-soft">
            <Clock className="text-rose-400" size={24} />
            <p className="text-gray-700">
              Cada segundo que pasa nos acerca más
            </p>
            <Heart className="text-rose-400 animate-pulse" size={20} fill="currentColor" />
          </div>
        </div>
      </div>
    </section>
  );
}
