import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

// src/pages/Products.jsx
interface Product {
  id: number;
  title: string;
price: number;
  image: string;
  description: string;
  category: string;
}

const Products = () => {
  const {
    data: products,
    error,
    loading,
  } = useFetch<Product[]>("https://fakestoreapi.com/products");

  console.log(products);
  
  // 4️⃣ Render states
  if (loading) return <p className="text-center py-10 w-full h-svh flex items-center justify-center">Loading products...</p>;
  if (error) return <p className="text-center text-red-600 py-10">{error}</p>;

    if (products)  return (
    <section className="min-h-screen w-fullpy-16 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Our Products
        </h1>
        <p className="text-gray-600 text-lg">
          Explore our collection of premium items handpicked just for you.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5 text-left">
              <h3
                className="text-xl font-semibold  mb-2 w-60 truncate"
                title={product.title}
              >
                {product.title}
              </h3>
              <p className="text-blue-600 font-bold mb-4">${product.price}</p>
              <div className="flex items-center justify-between gap-5">
                <Link
                  to={`${product.id}`}
                  className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                >
                  Details
                </Link>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
