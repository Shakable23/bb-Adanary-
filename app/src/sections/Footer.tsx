import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-8 md:p-12 shadow-soft text-center">
          <div className="flex justify-center mb-6">
            <Heart
              className="text-rose-500 animate-heartbeat"
              size={48}
              fill="currentColor"
            />
          </div>
          
          <p className="font-script text-3xl md:text-4xl gradient-text mb-4">
            Hecho con todo mi amor
          </p>
          
          <p className="text-gray-600 text-lg mb-6">
            Para la persona más especial de mi vida
          </p>
          
          <div className="flex items-center justify-center gap-3 text-rose-500">
            <Heart size={16} fill="currentColor" />
            <Heart size={20} fill="currentColor" />
            <Heart size={24} fill="currentColor" className="animate-pulse" />
            <Heart size={20} fill="currentColor" />
            <Heart size={16} fill="currentColor" />
          </div>
          
          <p className="text-gray-400 text-sm mt-8">
            Siempre tuyo, siempre tuya
          </p>
        </div>
      </div>
    </footer>
  );
}
