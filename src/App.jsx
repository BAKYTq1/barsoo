import { Navigate, Route, Routes } from "react-router-dom";
import AdminPage from "./pages/AdminPage";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ServicesPage from "./pages/ServicesPage";
import { getProducts, saveProducts } from "./utils/productStorage";
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const handleProductsChange = (updatedProducts) => {
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage products={products} />} />
      <Route path="/products" element={<ProductsPage products={products} />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route
        path="/admin"
        element={<AdminPage products={products} onProductsChange={handleProductsChange} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
