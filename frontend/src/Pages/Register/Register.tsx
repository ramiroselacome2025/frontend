import { useState, useEffect, type MouseEvent, type ChangeEvent } from "react";
import { ArrowRight, Lock, Mail, Eye, EyeOff, User } from "lucide-react";

const BurgerRegister = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5173/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Registro exitoso:", data);
        // Redirigir o mostrar mensaje de éxito
      } else {
        setError(data.message || "Error al registrarse");
      }
    } catch (err) {
      setError("Error de conexión. Intenta nuevamente.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-stone-950 overflow-hidden flex items-center">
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

      <div className="relative max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Register Card */}
          <div className="relative bg-stone-900/50 backdrop-blur-xl border border-orange-600/20 rounded-3xl p-8 lg:p-10 shadow-2xl">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 rounded-bl-full"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-600/5 rounded-tr-full"></div>

            <div className="relative space-y-8">
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="text-6xl mb-4">🍔</div>
                <h1 className="text-4xl font-light text-white tracking-tight">
                  <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent font-normal">
                    Crear Cuenta
                  </span>
                </h1>
                <p className="text-white/60 font-light">Únete a nuestra comunidad</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <p className="text-red-400 text-sm font-light text-center">{error}</p>
                </div>
              )}

              {/* Form Fields */}
              <div className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm text-white/70 font-light tracking-wider">Nombre</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full bg-stone-950/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-600/50 focus:bg-stone-950/70 transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm text-white/70 font-light tracking-wider">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      className="w-full bg-stone-950/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-600/50 focus:bg-stone-950/70 transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label className="text-sm text-white/70 font-light tracking-wider">Contraseña</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full bg-stone-950/50 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-600/50 focus:bg-stone-950/70 transition-all duration-300"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <label className="text-sm text-white/70 font-light tracking-wider">Confirmar Contraseña</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full bg-stone-950/50 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-600/50 focus:bg-stone-950/70 transition-all duration-300"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="group relative w-full px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-light tracking-wider transition-all duration-300 shadow-lg shadow-orange-900/50 hover:shadow-xl hover:shadow-orange-900/70 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>{loading ? "Registrando..." : "Crear Cuenta"}</span>
                    {!loading && <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />}
                  </span>
                </button>
              </div>

              {/* Login Link */}
              <div className="text-center pt-4 border-t border-white/10">
                <p className="text-white/50 font-light">
                  ¿Ya tienes cuenta?{" "}
                  <button className="text-orange-400 hover:text-orange-300 transition-colors font-normal">
                    Inicia Sesión
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BurgerRegister;