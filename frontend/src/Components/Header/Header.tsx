import { useState, useEffect, type FormEvent } from "react";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { href } from "react-router-dom";

const BurgerHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Aquí iría la lógica de autenticación
    setIsLoggedIn(true);
    setUserName("Usuario");
    setIsLoginOpen(false);
  };

  const handleRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Aquí iría la lógica de registro
    setIsLoggedIn(true);
    setUserName("Usuario");
    setIsRegisterOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
  };

  const navItems = [
    { label: "Inicio", href: "#home" },
    { label: "Menú", href: "#menu-section" },
    { label: "Promociones", href: "#promociones" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled ? "bg-stone-950/95 backdrop-blur-md border-b border-orange-900/20" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div
                className={`p-2.5 transition-all duration-500 ${
                  isScrolled
                    ? "bg-orange-600 text-white"
                    : "bg-orange-600/90 backdrop-blur-sm border border-orange-500/30 text-white"
                } rounded-xl shadow-xl`}
              >
                <span className="text-2xl">🍔</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-light tracking-widest text-white">BURGER HOUSE</span>
                <span className="text-xs font-thin tracking-widest text-white/60 -mt-1">GOURMET KITCHEN</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-light tracking-wider transition-all duration-300 relative group ${
                    isScrolled ? "text-white/90 hover:text-white" : "text-white/80 hover:text-white"
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {item.label}

                  {/* Underline effect */}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-white to-orange-500 transition-all duration-500 group-hover:w-full"></span>

                  {/* Dot indicator */}
                  <span className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100"></span>
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* User Section */}
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-white/80">
                    <User className="h-4 w-4" />
                    <span className="text-sm font-light">Hola, {userName}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-white/70 hover:text-white transition-all duration-300"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="text-sm font-light">Salir</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => href}
                    className={`px-4 py-2 rounded-full text-sm font-light tracking-wider transition-all duration-300 ${
                      isScrolled
                        ? "text-white/80 hover:text-white border border-white/20 hover:border-white/40"
                        : "text-white/80 hover:text-white border border-white/20 hover:border-white/40"
                    }`}
                  >
                    Iniciar Sesión
                  </button>
                  <button
                    onClick={() => setIsRegisterOpen(true)}
                    className={`px-4 py-2 rounded-full text-sm font-light tracking-wider transition-all duration-300 ${
                      isScrolled
                        ? "bg-orange-600 text-white hover:bg-orange-700"
                        : "bg-orange-600 text-white hover:bg-orange-700"
                    }`}
                  >
                    Registrarse
                  </button>
                </div>
              )}

              <div className="w-px h-6 bg-white/20"></div>

              <button
                className={`relative p-2.5 rounded-full transition-all duration-300 hover:scale-110 ${
                  isScrolled
                    ? "text-white/70 hover:text-white hover:bg-white/5"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                  0
                </span>
              </button>

              <button
                className={`relative px-7 py-2.5 rounded-full text-sm font-light tracking-wider transition-all duration-500 overflow-hidden group ${
                  isScrolled
                    ? "border border-white/30 text-white hover:text-black"
                    : "border border-white/20 text-white hover:text-black"
                }`}
              >
                <span className="relative z-10">Pedir Ahora</span>
                <div className="absolute inset-0 bg-white transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
                isScrolled ? "text-white hover:bg-white/10" : "text-white hover:bg-white/10"
              }`}
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute top-2 left-0 w-full h-0.5 bg-current transition-all duration-300 ${
                    isMenuOpen ? "rotate-45 translate-y-1" : ""
                  }`}
                ></span>
                <span
                  className={`absolute top-3.5 left-0 w-full h-0.5 bg-current transition-all duration-300 ${
                    isMenuOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`absolute top-5 left-0 w-full h-0.5 bg-current transition-all duration-300 ${
                    isMenuOpen ? "-rotate-45 -translate-y-1" : ""
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-500 ease-out overflow-hidden ${
            isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-stone-950/98 backdrop-blur-md border-t border-orange-900/20">
            <div className="px-4 py-8 space-y-6">
              {/* Mobile Navigation */}
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block text-white/90 hover:text-white text-lg font-light tracking-wider transition-all duration-300 hover:translate-x-2 ${
                    isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    transitionDelay: isMenuOpen ? `${100 + index * 100}ms` : "0ms",
                  }}
                >
                  <span className="relative">
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-white to-orange-500 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </a>
              ))}

              {/* Mobile User Section */}
              <div className="pt-4 border-t border-orange-900/20">
                {isLoggedIn ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-white/80">
                      <User className="h-5 w-5" />
                      <span className="font-light">Hola, {userName}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 text-white/70 hover:text-white transition-all duration-300 w-full py-3"
                    >
                      <LogOut className="h-5 w-5" />
                      <span className="font-light">Cerrar Sesión</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setIsLoginOpen(true);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full py-3 border border-white/20 text-white font-light tracking-wider rounded-xl transition-all duration-300 hover:bg-white/5 ${
                        isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: isMenuOpen ? "600ms" : "0ms" }}
                    >
                      Iniciar Sesión
                    </button>
                    <button
                      onClick={() => {
                        setIsRegisterOpen(true);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full py-3 bg-orange-600 text-white font-light tracking-wider rounded-xl transition-all duration-300 hover:bg-orange-700 ${
                        isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: isMenuOpen ? "650ms" : "0ms" }}
                    >
                      Registrarse
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile CTA */}
              <div className="pt-6 border-t border-orange-900/20 space-y-4">
                <button
                  className={`flex items-center justify-center space-x-3 text-white/80 hover:text-white transition-all duration-300 w-full py-3 border border-white/20 rounded-xl ${
                    isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: isMenuOpen ? "700ms" : "0ms" }}
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span className="font-light tracking-wider">Ver Carrito (0)</span>
                </button>

                <button
                  className={`w-full relative overflow-hidden py-3.5 border border-orange-600/50 bg-orange-600/10 text-white font-light tracking-wider rounded-xl transition-all duration-500 group hover:text-black ${
                    isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: isMenuOpen ? "750ms" : "0ms" }}
                >
                  <span className="relative z-10">Pedir Ahora</span>
                  <div className="absolute inset-0 bg-orange-500 transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative line */}
        <div
          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 transition-all duration-700 ${
            isScrolled ? "w-0" : "w-20"
          } h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent`}
        ></div>
      </header>
    </>
  );
};

export default BurgerHeader;
