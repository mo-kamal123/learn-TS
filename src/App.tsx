import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/Hero";
import Products from "./components/Products";
import ProductDetails from "./components/Product";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="flex h-screen">
        <div className="rounded w-full flex justify-between flex-wrap">
          <Routes>
            <Route path="" element={<HeroSection />}/>
            <Route path="/products" element={<Products />}/>
            <Route path="/products/:productId" element={<ProductDetails />}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
