import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, ChefHat,  } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-stone-950 to-neutral-950 text-white relative overflow-hidden">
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

      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl"></div>

      {/* Newsletter Section */}
      <div className="relative z-10 border-b border-white/10">

      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo y descripción */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-orange-600 rounded-xl p-2.5 shadow-xl">
                <span className="text-2xl">🍔</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-light tracking-widest text-white">BURGER HOUSE</span>
                <span className="text-xs font-thin tracking-widest text-white/60 -mt-1">GOURMET KITCHEN</span>
              </div>
            </div>
            <p className="text-white/60 mb-6 font-light leading-relaxed">
              Las mejores hamburguesas artesanales de la ciudad. Ingredientes premium, sabores únicos y una experiencia
              gastronómica inolvidable.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/5 border border-white/20 rounded-full flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 border border-white/20 rounded-full flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 border border-white/20 rounded-full flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Menú rápido */}
          <div>
            <h4 className="text-lg font-light text-white mb-6 tracking-wider flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-orange-500" />
              Nuestro Menú
            </h4>
            <ul className="space-y-3">
              {[
                "Hamburguesas Clásicas",
                "Hamburguesas Premium",
                "Hamburguesas Vegetarianas",
                "Acompañamientos",
                "Bebidas",
                "Postres",
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-white/60 hover:text-orange-500 transition-colors font-light flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Información de contacto */}
          <div>
            <h4 className="text-lg font-light text-white mb-6 tracking-wider">Contacto</h4>
            <div className="space-y-4">
              <a
                href="#"
                className="flex items-start gap-3 text-white/60 hover:text-orange-500 transition-colors group"
              >
                <MapPin className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="font-light">
                  Av. Principal 123, Centro
                  <br />
                  Buenos Aires, Argentina
                </span>
              </a>
              <a
                href="tel:+5411234567890"
                className="flex items-center gap-3 text-white/60 hover:text-orange-500 transition-colors"
              >
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="font-light">+54 11 1234-5678</span>
              </a>
              <a
                href="mailto:info@burgerhouse.com"
                className="flex items-center gap-3 text-white/60 hover:text-orange-500 transition-colors"
              >
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="font-light">info@burgerhouse.com</span>
              </a>
            </div>
          </div>

          {/* Horarios */}
          <div>
            <h4 className="text-lg font-light text-white mb-6 tracking-wider flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-500" />
              Horarios
            </h4>
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-orange-500/30 transition-colors">
                <p className="text-white font-light mb-1">Lunes - Jueves</p>
                <p className="text-orange-400 text-sm font-light">11:00 - 23:00</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-orange-500/30 transition-colors">
                <p className="text-white font-light mb-1">Viernes - Sábado</p>
                <p className="text-orange-400 text-sm font-light">11:00 - 24:00</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-orange-500/30 transition-colors">
                <p className="text-white font-light mb-1">Domingo</p>
                <p className="text-orange-400 text-sm font-light">12:00 - 22:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Línea divisoria */}
      <div className="relative z-10 border-t border-white/10"></div>

      {/* Bottom Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/50 text-sm font-light">
            © 2024 Burger House. Todos los derechos reservados. | Creado por{" "}
            <span className="text-orange-500">Tobias Fernandez</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#" className="text-white/50 hover:text-orange-500 transition-colors font-light">
              Política de Privacidad
            </a>
            <a href="#" className="text-white/50 hover:text-orange-500 transition-colors font-light">
              Términos y Condiciones
            </a>
            <a href="#" className="text-white/50 hover:text-orange-500 transition-colors font-light">
              Delivery
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
    </footer>
  );
};

export default Footer;
