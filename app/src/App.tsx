import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import Hero from './sections/Hero';
import Poemas from './sections/Poemas';
import Galeria from './sections/Galeria';
import CosasQueAmo from './sections/CosasQueAmo';
import Canciones from './sections/Canciones';
import CuentaRegresiva from './sections/CuentaRegresiva';
import KitCuidado from './sections/KitCuidado';
import Footer from './sections/Footer';

function App() {
  const [hearts, setHearts] = useState<{ id: number; x: number; delay: number }[]>([]);

  useEffect(() => {
    // Crear corazones flotantes aleatorios
    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Corazones flotantes de fondo */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float"
            style={{
              left: `${heart.x}%`,
              top: '100%',
              animationDelay: `${heart.delay}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            <Heart
              className="text-pink-200/40"
              size={16 + Math.random() * 20}
              fill="currentColor"
            />
          </div>
        ))}
      </div>

      {/* Contenido principal */}
      <main className="relative z-10">
        <Hero />
        <Poemas />
        <Galeria />
        <CosasQueAmo />
        <Canciones />
        <CuentaRegresiva />
        <KitCuidado />
        <Footer />
      </main>
    </div>
  );
}

export default App;
