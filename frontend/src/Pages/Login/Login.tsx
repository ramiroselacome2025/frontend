import { useState, useEffect, type FormEvent } from "react";
import { ArrowRight, Lock, Mail, Eye, EyeOff } from "lucide-react";

const BurgerLogin = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login:", { email, password });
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
          {/* Login Card */}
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
                    Iniciar Sesión
                  </span>
                </h1>
                <p className="text-white/60 font-light">Ingresa a tu cuenta</p>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm text-white/70 font-light tracking-wider">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full bg-stone-950/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-600/50 focus:bg-stone-950/70 transition-all duration-300"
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
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-stone-950/50 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-white placeholder-white/30 focus:outline-none focus:border-orange-600/50 focus:bg-stone-950/70 transition-all duration-300"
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

                {/* Forgot Password */}
                <div className="text-right">
                  <button className="text-sm text-orange-400 hover:text-orange-300 transition-colors font-light">
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group relative w-full px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-light tracking-wider transition-all duration-300 shadow-lg shadow-orange-900/50 hover:shadow-xl hover:shadow-orange-900/70 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Ingresar</span>
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>
              </form>

              {/* Sign Up Link */}
              <div className="text-center pt-4 border-t border-white/10">
                <p className="text-white/50 font-light">
                  ¿No tienes cuenta?{" "}
                  <button className="text-orange-400 hover:text-orange-300 transition-colors font-normal">
                    Regístrate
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

export default BurgerLogin;