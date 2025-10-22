import { useState, useEffect } from "react";
import { ArrowRight, Star } from "lucide-react";

const BurgerHero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-stone-950 overflow-hidden flex items-center" id="home">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-transparent to-stone-950"></div>

      {/* Animated Background Elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 left-20 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div
              className={`inline-flex items-center space-x-2 bg-orange-600/10 border border-orange-600/30 rounded-full px-4 py-2 backdrop-blur-sm transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-orange-400 text-sm font-light tracking-wider">Gourmet Experience</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1
                className={`text-5xl sm:text-6xl lg:text-7xl font-light text-white tracking-tight transition-all duration-1000 delay-200 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Las Mejores
                <span className="block mt-2 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent font-normal">
                  Hamburguesas
                </span>
                <span className="block mt-2">de la Ciudad</span>
              </h1>

              <p
                className={`text-lg text-white/60 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Ingredientes premium, recetas artesanales y una experiencia única en cada bocado. Descubre el sabor que
                te hará volver.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <button className="group relative px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-light tracking-wider transition-all duration-300 overflow-hidden shadow-lg shadow-orange-900/50 hover:shadow-xl hover:shadow-orange-900/70 hover:scale-105">
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>Ver Menú</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>

              <button className="group relative px-8 py-4 border border-white/20 hover:border-white/40 text-white rounded-full font-light tracking-wider transition-all duration-300 overflow-hidden backdrop-blur-sm hover:bg-white/5">
                <span className="relative z-10">Nuestras Promociones</span>
              </button>
            </div>

            {/* Stats */}
            <div
              className={`flex items-center gap-8 pt-8 border-t border-white/10 transition-all duration-1000 delay-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div>
                <div className="text-3xl font-light text-white">+500</div>
                <div className="text-sm text-white/50 font-light tracking-wider">Clientes Felices</div>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <div className="text-3xl font-light text-white">4.9</div>
                <div className="text-sm text-white/50 font-light tracking-wider">Calificación</div>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <div className="text-3xl font-light text-white">15+</div>
                <div className="text-sm text-white/50 font-light tracking-wider">Variedades</div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div
              className={`relative transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-90 rotate-6"
              }`}
            >
              {/* Decorative circles */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-orange-600/20 rounded-full"></div>
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-orange-600/30 rounded-full animate-ping"
                style={{ animationDuration: "3s" }}
              ></div>

              {/* Main visual element */}
              <div className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-orange-600/20 to-orange-900/20 rounded-full backdrop-blur-sm border border-orange-600/30 flex items-center justify-center shadow-2xl shadow-orange-900/50">
                <div className="text-9xl animate-pulse">🍔</div>
              </div>

              {/* Floating badges */}
              <div className="absolute top-10 -right-4 bg-stone-900/90 backdrop-blur-md border border-orange-600/30 rounded-2xl p-4 shadow-xl animate-float">
                <div className="text-2xl mb-1">🔥</div>
                <div className="text-sm text-white font-light">Hot Deal</div>
                <div className="text-xs text-white/50">-30% Off</div>
              </div>

              <div
                className="absolute bottom-16 -left-4 bg-stone-900/90 backdrop-blur-md border border-orange-600/30 rounded-2xl p-4 shadow-xl animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                  <span className="text-white font-light">4.9</span>
                </div>
                <div className="text-xs text-white/50">+500 Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default BurgerHero;
