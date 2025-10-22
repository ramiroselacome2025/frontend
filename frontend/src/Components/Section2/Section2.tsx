import { useState, useEffect } from "react";
import { ChefHat, Heart, Award, Users, Clock, Sparkles } from "lucide-react";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("historia");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });

    const section = document.getElementById("about-section");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Users, value: "500+", label: "Clientes Felices", color: "emerald" },
    { icon: ChefHat, value: "10+", label: "Años de Experiencia", color: "blue" },
    { icon: Award, value: "15+", label: "Premios Ganados", color: "purple" },
    { icon: Clock, value: "24/7", label: "Servicio", color: "orange" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Pasión",
      description: "Cada hamburguesa es preparada con amor y dedicación absoluta",
      color: "from-red-500 to-pink-600",
    },
    {
      icon: Award,
      title: "Calidad",
      description: "Solo usamos ingredientes premium de proveedores locales certificados",
      color: "from-yellow-500 to-orange-600",
    },
    {
      icon: ChefHat,
      title: "Experiencia",
      description: "Técnicas culinarias tradicionales con un toque moderno único",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Sparkles,
      title: "Innovación",
      description: "Constantemente creando nuevos sabores para sorprenderte",
      color: "from-purple-500 to-pink-600",
    },
  ];

  const tabs = [
    { id: "historia", label: "Nuestra Historia" },
    { id: "mision", label: "Misión & Visión" },
    { id: "equipo", label: "Nuestro Equipo" },
  ];

  return (
    <section
      id="about-section"
      className="py-20 bg-gradient-to-b from-stone-950 via-slate-900 to-stone-950 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-40 left-20 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-40 right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 right-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-400 px-5 py-2.5 rounded-full font-light tracking-wider mb-6 backdrop-blur-sm">
            <Heart className="w-4 h-4" />
            <span>Sobre Nosotros</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-light text-white mb-4 tracking-tight">
            La Historia detrás
            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-cyan-500 to-teal-500 bg-clip-text text-transparent font-normal">
              del Mejor Sabor
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            Descubre la pasión y dedicación que ponemos en cada hamburguesa desde nuestros inicios
          </p>
        </div>

        {/* Stats Grid */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <stat.icon className={`w-8 h-8 text-${stat.color}-500 mb-4 group-hover:scale-110 transition-transform`} />
              <div
                className={`text-4xl font-light text-white mb-2 bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 bg-clip-text text-transparent`}
              >
                {stat.value}
              </div>
              <div className="text-white/60 text-sm font-light tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Side - Tabs Content */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            {/* Tabs */}
            <div className="flex gap-2 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-full font-light tracking-wider transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                      : "bg-slate-800/50 text-white/70 border border-blue-500/20 hover:border-blue-500/40"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8">
              {activeTab === "historia" && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-light text-white mb-4">Todo Comenzó en 2020</h3>
                  <p className="text-white/70 font-light leading-relaxed">
                    En plena pandemia, <span className="text-blue-400 font-normal">Tobias Fernandez</span> decidió
                    seguir su pasión por la gastronomía. Lo que comenzó como un emprendimiento desde casa, se convirtió
                    en el restaurante de hamburguesas más querido de la ciudad.
                  </p>
                  <p className="text-white/70 font-light leading-relaxed">
                    Cada receta fue perfeccionada durante meses, probando ingredientes y técnicas hasta lograr el
                    equilibrio perfecto entre tradición e innovación. Hoy, nuestras hamburguesas son el resultado de
                    años de dedicación y amor por el arte culinario.
                  </p>
                  <div className="pt-4 border-t border-blue-500/20">
                    <p className="text-blue-400 font-light italic">
                      "Mi objetivo siempre fue crear la hamburguesa perfecta, una que hiciera sonreír a cada persona que
                      la pruebe" - Tobias Fernandez
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "mision" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-light text-white mb-3 flex items-center gap-2">
                      <Award className="w-6 h-6 text-blue-400" />
                      Nuestra Misión
                    </h3>
                    <p className="text-white/70 font-light leading-relaxed">
                      Crear experiencias gastronómicas memorables a través de hamburguesas artesanales de la más alta
                      calidad, preparadas con ingredientes frescos y locales, manteniendo siempre el compromiso con la
                      excelencia y la satisfacción del cliente.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-light text-white mb-3 flex items-center gap-2">
                      <Sparkles className="w-6 h-6 text-cyan-400" />
                      Nuestra Visión
                    </h3>
                    <p className="text-white/70 font-light leading-relaxed">
                      Ser el referente en hamburguesas gourmet, expandiéndonos a nivel nacional mientras mantenemos la
                      calidad artesanal y el toque personal que nos caracteriza. Queremos que cada sucursal sea un
                      espacio de encuentro donde la comida excepcional se combine con momentos inolvidables.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "equipo" && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-light text-white mb-4">Un Equipo Apasionado</h3>
                  <p className="text-white/70 font-light leading-relaxed">
                    Nuestro equipo está conformado por chefs experimentados y personas apasionadas por la gastronomía.
                    Cada miembro aporta su talento único para crear la experiencia perfecta.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-blue-500/20">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold mb-3">
                        TF
                      </div>
                      <h4 className="text-white font-light mb-1">Tobias Fernandez</h4>
                      <p className="text-blue-400 text-sm font-light">Fundador & Chef</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-xl p-4 border border-blue-500/20">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold mb-3">
                        +10
                      </div>
                      <h4 className="text-white font-light mb-1">Nuestro Team</h4>
                      <p className="text-cyan-400 text-sm font-light">Chefs & Staff</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Values */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h3 className="text-3xl font-light text-white mb-8">Nuestros Valores</h3>
            <div className="space-y-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group bg-slate-900/50 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:scale-105"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-light text-white mb-2">{value.title}</h4>
                      <p className="text-white/60 font-light leading-relaxed text-sm">{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-sm border border-blue-500/40 rounded-3xl p-8 lg:p-12">
            <div className="max-w-3xl mx-auto">
              <Sparkles className="w-12 h-12 text-blue-400 mx-auto mb-6" />
              <h3 className="text-3xl lg:text-4xl font-light text-white mb-4 tracking-tight">
                ¿Quieres Ser Parte de Nuestra Historia?
              </h3>
              <p className="text-lg text-white/70 mb-8 font-light leading-relaxed">
                Únete a nuestra familia y disfruta de beneficios exclusivos, promociones especiales y sé el primero en
                probar nuestras nuevas creaciones.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-light tracking-wider hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 shadow-lg shadow-blue-900/50">
                  Únete al Club
                </button>
                <button className="px-8 py-3.5 border border-blue-500/40 text-white rounded-full font-light tracking-wider hover:bg-blue-500/10 transition-all transform hover:scale-105">
                  Conoce Más
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
