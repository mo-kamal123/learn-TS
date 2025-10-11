import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

// Example data — you can replace with API or props later
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}
const ProductDetails = () => {
  const { productId } = useParams();
  console.log(productId);
  const { data: product, error, loading } = useFetch<Product>(
    `https://fakestoreapi.com/products/${productId}`
  );
  console.log(product);
  
  if (error) {
    return (
      <div className="h-screen  w-full flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
        <Link to="/products" className="text-blue-600 hover:underline text-lg">
          Back to Products
        </Link>
      </div>
    );
  }
  // 4️⃣ Render states
  if (loading)
    return (
      <p className="text-center py-10 w-full h-svh flex items-center justify-center">
        Loading products...
      </p>
    );
  if (product)
    return (
      <section className="min-h-screen w-full  py-16 px-6">
        <div className="max-w-5xl mx-auto bg-stone-950 rounded-2xl shadow-lg overflow-hidden md:flex">
          <div className="md:w-1/2">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-96 object-cover"
            />
          </div>

          <div className="p-8 md:w-1/2 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-4">
              {product.title}
            </h1>
            <p className="text-blue-600 text-2xl font-semibold mb-6">
              ${product.price}
            </p>
            <p className="text-gray-600 text-lg mb-8">{product.description}</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg transition">
              Add to Cart
            </button>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className="text-blue-600 hover:underline text-lg"
          >
            ← Back to Products
          </Link>
        </div>
      </section>
    );
};

export default ProductDetails;
