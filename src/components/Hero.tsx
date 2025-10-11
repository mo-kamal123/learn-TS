// src/components/HeroSection.tsx
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="relative h-screen w-full flex flex-col items-center justify-center text-center text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Discover Our Best Products
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Shop the latest items with top quality and unbeatable prices that fit every style.
        </p>
        <Link
          to="/products"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-lg transition"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
