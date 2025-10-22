import { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Instagram, Facebook, Twitter } from "lucide-react";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });

    const section = document.getElementById("contact-section");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      content: "Av. Principal 123, Centro",
      subContent: "Buenos Aires, Argentina",
      link: "https://maps.google.com",
      color: "from-red-500 to-pink-600",
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+54 11 1234-5678",
      subContent: "Lun - Dom: 11:00 - 24:00",
      link: "tel:+5411234567890",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@burgerhouse.com",
      subContent: "Respuesta en 24hs",
      link: "mailto:info@burgerhouse.com",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "+54 11 9876-5432",
      subContent: "Atención inmediata",
      link: "https://wa.me/5491198765432",
      color: "from-emerald-500 to-green-600",
    },
  ];

  const schedule = [
    { day: "Lunes - Jueves", hours: "11:00 - 23:00" },
    { day: "Viernes - Sábado", hours: "11:00 - 24:00" },
    { day: "Domingo", hours: "12:00 - 22:00" },
  ];

  const socialLinks = [
    { icon: Instagram, name: "Instagram", handle: "@burgerhouse", color: "from-pink-500 to-rose-600" },
    { icon: Facebook, name: "Facebook", handle: "/burgerhouse", color: "from-blue-500 to-blue-700" },
    { icon: Twitter, name: "Twitter", handle: "@burgerhouse", color: "from-sky-400 to-blue-500" },
  ];

  return (
    <section
      id="contact-section"
      className="py-20 bg-gradient-to-b from-stone-950 via-zinc-900 to-stone-950 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-40 left-20 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-40 right-20 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 px-5 py-2.5 rounded-full font-light tracking-wider mb-6 backdrop-blur-sm">
            <MessageCircle className="w-4 h-4" />
            <span>Contáctanos</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-light text-white mb-4 tracking-tight">
            Hablemos de tu
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 bg-clip-text text-transparent font-normal">
              Próxima Orden
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            Estamos aquí para ayudarte. Envíanos un mensaje o visítanos en nuestro local.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {contactInfo.map((info, index) => (
            <a
              key={index}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-zinc-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <info.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-light text-lg mb-2 tracking-wider">{info.title}</h3>
              <p className="text-emerald-400 font-light mb-1">{info.content}</p>
              <p className="text-white/50 text-sm font-light">{info.subContent}</p>
            </a>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-light text-white mb-6 tracking-wider">Envíanos un Mensaje</h3>

              {isSubmitted ? (
                <div className="bg-gradient-to-r from-emerald-600/20 to-green-600/20 border border-emerald-500/40 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl text-white font-light mb-2">¡Mensaje Enviado!</h4>
                  <p className="text-white/60 font-light">Nos pondremos en contacto contigo pronto.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-white/70 font-light mb-2 tracking-wider">Nombre</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors backdrop-blur-sm font-light"
                      placeholder="Tu nombre completo"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 font-light mb-2 tracking-wider">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors backdrop-blur-sm font-light"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 font-light mb-2 tracking-wider">Teléfono</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors backdrop-blur-sm font-light"
                      placeholder="+54 11 1234-5678"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 font-light mb-2 tracking-wider">Mensaje</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors backdrop-blur-sm font-light resize-none"
                      placeholder="Cuéntanos cómo podemos ayudarte..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-xl font-light tracking-wider transition-all transform hover:scale-105 shadow-lg shadow-emerald-900/50 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Schedule & Social */}
          <div
            className={`space-y-8 transform transition-all duration-1000 delay-500 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            {/* Schedule */}
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-emerald-500" />
                <h3 className="text-2xl font-light text-white tracking-wider">Horarios de Atención</h3>
              </div>
              <div className="space-y-4">
                {schedule.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4 hover:border-emerald-500/30 transition-colors"
                  >
                    <span className="text-white font-light">{item.day}</span>
                    <span className="text-emerald-400 font-light">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-light text-white mb-6 tracking-wider">Síguenos</h3>
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="group flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-emerald-500/30 transition-all duration-300 hover:scale-105"
                  >
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      <social.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-light">{social.name}</p>
                      <p className="text-white/50 text-sm font-light">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-light text-white mb-6 tracking-wider">Encuéntranos</h3>
              <div className="relative h-64 bg-gradient-to-br from-emerald-600/20 to-green-600/20 rounded-xl overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <p className="text-white font-light mb-2">Av. Principal 123, Centro</p>
                  <p className="text-white/60 text-sm font-light mb-4">Buenos Aires, Argentina</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-light transition-colors"
                  >
                    Ver en Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
