import { useState, useEffect } from "react";
import { Star, Heart, Clock, Flame, Award, ShoppingCart, TrendingUp, Sparkles } from "lucide-react";

const MenuSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("burgers");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });

    const section = document.getElementById("menu-section");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: "burgers", name: "Hamburguesas", icon: "🍔", count: 6 },
    { id: "sides", name: "Acompañamientos", icon: "🍟", count: 3 },
    { id: "drinks", name: "Bebidas", icon: "🥤", count: 2 },
    { id: "desserts", name: "Postres", icon: "🍰", count: 1 },
  ];

  const menuItems = {
    burgers: [
      {
        id: "1",
        name: "The Classic",
        description: "Carne premium, lechuga fresca, tomate, cebolla caramelizada y nuestra salsa secreta",
        price: "$12.99",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        badge: "Bestseller",
        rating: 4.9,
        reviews: 234,
        time: "12 min",
        calories: "580",
      },
      {
        id: "2",
        name: "BBQ Master",
        description: "Doble carne angus, tocino ahumado, salsa BBQ casera y cebolla crispy",
        price: "$16.99",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop",
        badge: "Premium",
        rating: 4.8,
        reviews: 189,
        time: "15 min",
        calories: "720",
      },
      {
        id: "3",
        name: "Veggie Supreme",
        description: "Hamburguesa vegetal gourmet con aguacate, rúcula, tomate seco y aioli de hierbas",
        price: "$13.99",
        image: "https://images.unsplash.com/photo-1525059696034-4967a729002e?w=400&h=300&fit=crop",
        badge: "Vegano",
        rating: 4.7,
        reviews: 156,
        time: "10 min",
        calories: "420",
      },
      {
        id: "4",
        name: "Cheese Explosion",
        description: "Triple queso derretido (cheddar, gouda, mozzarella), carne jugosa y salsa de queso especial",
        price: "$15.99",
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
        badge: "Popular",
        rating: 4.9,
        reviews: 312,
        time: "13 min",
        calories: "680",
      },
      {
        id: "5",
        name: "Spicy Jalapeño",
        description: "Carne sazonada con especias, jalapeños frescos, queso pepper jack y salsa chipotle",
        price: "$14.99",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400&h=300&fit=crop",
        badge: "Picante",
        rating: 4.6,
        reviews: 178,
        time: "14 min",
        calories: "620",
      },
      {
        id: "6",
        name: "Truffle Deluxe",
        description: "Carne wagyu premium, trufa negra, rúcula salvaje, parmesano y aioli de trufa",
        price: "$24.99",
        image: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=300&fit=crop",
        badge: "Gourmet",
        rating: 5.0,
        reviews: 89,
        time: "18 min",
        calories: "750",
      },
    ],
    sides: [
      {
        id: "7",
        name: "Papas Clásicas",
        description: "Papas fritas doradas y crujientes con sal marina y romero",
        price: "$4.99",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop",
        rating: 4.5,
        reviews: 445,
        time: "8 min",
        calories: "320",
      },
      {
        id: "8",
        name: "Onion Rings",
        description: "Aros de cebolla extra crujientes con salsa ranch casera",
        price: "$5.99",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop",
        rating: 4.6,
        reviews: 267,
        time: "10 min",
        calories: "280",
      },
      {
        id: "9",
        name: "Sweet Potato Fries",
        description: "Papas de camote con especias cajun y salsa de maple-mostaza",
        price: "$6.99",
        image: "https://images.unsplash.com/photo-1553787344-831c6a6ac3ee?w=400&h=300&fit=crop",
        badge: "Saludable",
        rating: 4.4,
        reviews: 198,
        time: "12 min",
        calories: "240",
      },
    ],
    drinks: [
      {
        id: "10",
        name: "Coca Cola",
        description: "Refrescante bebida clásica bien fría con hielo",
        price: "$2.99",
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop",
        rating: 4.3,
        reviews: 512,
        time: "1 min",
        calories: "140",
      },
      {
        id: "11",
        name: "Milkshake Vainilla",
        description: "Cremoso batido de vainilla premium con crema batida y cereza",
        price: "$5.99",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop",
        badge: "Cremoso",
        rating: 4.8,
        reviews: 289,
        time: "5 min",
        calories: "380",
      },
    ],
    desserts: [
      {
        id: "12",
        name: "Brownie Supremo",
        description: "Brownie de chocolate belga con helado de vainilla bourbon y salsa caliente",
        price: "$6.99",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
        badge: "Irresistible",
        rating: 4.9,
        reviews: 334,
        time: "8 min",
        calories: "520",
      },
    ],
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]));
  };

  const addToCart = (id: string) => {
    setCartItems((prev) => [...prev, id]);
    setTimeout(() => {
      setCartItems((prev) => prev.filter((item) => item !== id));
    }, 2000);
  };

  const getBadgeStyle = (badge: string) => {
    const styles = {
      Bestseller: "bg-gradient-to-r from-yellow-500 to-orange-500 text-white",
      Premium: "bg-gradient-to-r from-purple-600 to-pink-600 text-white",
      Vegano: "bg-gradient-to-r from-green-500 to-emerald-600 text-white",
      Popular: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
      Picante: "bg-gradient-to-r from-red-500 to-orange-600 text-white",
      Gourmet: "bg-gradient-to-r from-amber-500 to-yellow-600 text-white",
      Saludable: "bg-gradient-to-r from-green-400 to-lime-500 text-white",
      Cremoso: "bg-gradient-to-r from-pink-500 to-rose-500 text-white",
      Irresistible: "bg-gradient-to-r from-orange-500 to-red-500 text-white",
    };
    return styles[badge as keyof typeof styles] || "bg-gray-500 text-white";
  };

  return (
    <section
      id="menu-section"
      className="py-20 bg-gradient-to-b from-stone-950 via-neutral-900 to-stone-950 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #f97316 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-40 right-20 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-40 left-20 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-amber-600/20 border border-amber-500/40 text-amber-400 px-5 py-2.5 rounded-full font-light tracking-wider mb-6 backdrop-blur-sm">
            <Award className="w-4 h-4" />
            <span>Nuestro Menú Gourmet</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-light text-white mb-4 tracking-tight">
            Sabores que
            <span className="block mt-2 bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent font-normal">
              Conquistan Paladares
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            Cada plato es una obra maestra culinaria preparada con ingredientes premium y mucho amor por el sabor
            auténtico.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`group relative flex items-center gap-3 px-6 py-3.5 rounded-full font-light tracking-wider transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-amber-600 to-yellow-600 text-white shadow-lg shadow-amber-900/50 border border-amber-500/50"
                  : "bg-neutral-800/50 text-white/70 border border-amber-500/20 hover:border-amber-500/40 hover:text-white hover:bg-neutral-800/80 backdrop-blur-sm"
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span>{category.name}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  selectedCategory === category.id ? "bg-white/20" : "bg-white/10"
                }`}
              >
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems[selectedCategory as keyof typeof menuItems]?.map((item, index) => (
            <div
              key={item.id}
              className={`group bg-neutral-900/80 backdrop-blur-sm border border-amber-500/20 rounded-2xl hover:border-amber-500/50 shadow-lg hover:shadow-2xl hover:shadow-amber-900/30 transition-all duration-500 overflow-hidden transform hover:scale-105 hover:-translate-y-1 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-60"></div>

                {/* Badge */}
                {item.badge && (
                  <div
                    className={`absolute top-3 left-3 ${getBadgeStyle(
                      item.badge
                    )} px-3 py-1.5 rounded-full text-xs font-light tracking-wide shadow-lg backdrop-blur-sm flex items-center gap-1`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {item.badge}
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm ${
                    favorites.includes(item.id)
                      ? "bg-red-500 text-white scale-110"
                      : "bg-white/10 text-white/70 hover:bg-red-500 hover:text-white hover:scale-110 border border-white/20"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favorites.includes(item.id) ? "fill-current" : ""}`} />
                </button>

                {/* Quick Stats */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <div className="bg-white/10 backdrop-blur-md rounded-full px-2.5 py-1 flex items-center gap-1 border border-white/20">
                    <Clock className="w-3 h-3 text-orange-400" />
                    <span className="text-white text-xs font-light">{item.time}</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-full px-2.5 py-1 flex items-center gap-1 border border-white/20">
                    <Flame className="w-3 h-3 text-orange-400" />
                    <span className="text-white text-xs font-light">{item.calories} cal</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-light text-white group-hover:text-orange-400 transition-colors tracking-wide">
                    {item.name}
                  </h3>
                  <span className="text-2xl font-light text-orange-500">{item.price}</span>
                </div>

                <p className="text-white/60 text-sm mb-4 leading-relaxed font-light">{item.description}</p>

                {/* Stats & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                      <span className="text-white text-sm font-light">{item.rating}</span>
                      <span className="text-white/40 text-xs">({item.reviews})</span>
                    </div>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>

                  <button
                    onClick={() => addToCart(item.id)}
                    className={`relative px-4 py-2 rounded-full font-light text-sm transition-all duration-300 overflow-hidden group/btn ${
                      cartItems.includes(item.id)
                        ? "bg-green-600 text-white"
                        : "bg-orange-600 hover:bg-orange-700 text-white"
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      <span>{cartItems.includes(item.id) ? "Añadido!" : "Agregar"}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className={`text-center mt-16 transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="bg-gradient-to-br from-orange-600/20 to-orange-900/20 backdrop-blur-sm border border-orange-600/30 rounded-3xl p-8 lg:p-12 text-white">
            <div className="max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-orange-600/20 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span className="text-orange-400 text-sm font-light tracking-wider">Menú Personalizado</span>
              </div>
              <h3 className="text-3xl lg:text-4xl font-light mb-4 tracking-tight">¿No encuentras lo que buscas?</h3>
              <p className="text-lg mb-8 text-white/70 font-light leading-relaxed">
                Tenemos muchas más opciones personalizables y creamos combinaciones especiales según tus gustos.
                ¡Contáctanos y armamos algo único para ti!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3.5 bg-white text-orange-600 rounded-full font-light tracking-wider hover:bg-orange-50 transition-colors transform hover:scale-105 shadow-lg">
                  Ver Menú Completo
                </button>
                <button className="px-8 py-3.5 border border-white/30 text-white rounded-full font-light tracking-wider hover:bg-white/10 transition-colors transform hover:scale-105">
                  Personalizar Orden
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
