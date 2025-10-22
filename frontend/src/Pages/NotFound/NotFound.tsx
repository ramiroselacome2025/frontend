import React from "react";
import { Home, Search, ArrowLeft, UtensilsCrossed } from "lucide-react";

const NotFound: React.FC = () => {
  const handleGoHome = () => {
    // Aquí puedes usar tu router (React Router, Next.js, etc.)
    window.location.href = "/";
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Hamburguesa 404 animada */}
        <div className="relative mb-8">
          <div className="text-9xl font-bold text-amber-600 mb-4 animate-bounce">404</div>
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
            <div className="text-6xl animate-pulse">🍔</div>
          </div>
        </div>

        {/* Mensaje principal */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 mb-4">¡Ups! Esta hamburguesa no existe</h1>
          <p className="text-xl text-amber-700 mb-2">Parece que la página que buscas se fue a otro restaurante</p>
          <p className="text-lg text-amber-600">
            Pero no te preocupes, tenemos muchas otras deliciosas opciones para ti
          </p>
        </div>

        {/* Ilustración con íconos */}
        <div className="flex justify-center items-center mb-8 space-x-4">
          <div className="bg-amber-200 p-4 rounded-full animate-pulse">
            <UtensilsCrossed className="w-8 h-8 text-amber-700" />
          </div>
          <div className="text-4xl">🍟</div>
          <div className="bg-amber-200 p-4 rounded-full animate-pulse delay-300">
            <Search className="w-8 h-8 text-amber-700" />
          </div>
          <div className="text-4xl">🥤</div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={handleGoHome}
            className="flex items-center px-8 py-3 bg-amber-600 text-white rounded-full font-semibold hover:bg-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5 mr-2" />
            Ir al Inicio
          </button>

          <button
            onClick={handleGoBack}
            className="flex items-center px-8 py-3 bg-transparent border-2 border-amber-600 text-amber-600 rounded-full font-semibold hover:bg-amber-600 hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver Atrás
          </button>
        </div>

        {/* Sugerencias */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-amber-800 mb-4">¿Qué tal si pruebas esto?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-amber-700">
            <div className="flex flex-col items-center p-4 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">🍔</div>
              <span className="font-medium">Nuestro Menú</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">📞</div>
              <span className="font-medium">Contacto</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer">
              <div className="text-2xl mb-2">🚚</div>
              <span className="font-medium">Delivery</span>
            </div>
          </div>
        </div>

        {/* Mensaje adicional */}
        <div className="mt-8 text-amber-600">
          <p className="text-sm">
            Si crees que esto es un error, puedes contactarnos y te ayudaremos a encontrar lo que buscas
          </p>
        </div>

        {/* Elementos decorativos flotantes */}
        <div className="absolute top-20 left-10 text-2xl animate-bounce delay-700">🍕</div>
        <div className="absolute top-40 right-20 text-2xl animate-bounce delay-1000">🌮</div>
        <div className="absolute bottom-20 left-20 text-2xl animate-bounce delay-500">🍰</div>
        <div className="absolute bottom-40 right-10 text-2xl animate-bounce delay-300">🥪</div>
      </div>
    </div>
  );
};

export default NotFound;
