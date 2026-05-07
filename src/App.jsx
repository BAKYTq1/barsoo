import { Navigate, Route, Routes } from "react-router-dom";
import AdminPage from "./pages/AdminPage";
import HomePage from "./pages/HomePage";
import ProductCatalogPage from "./pages/ProductCatalogPage";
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
      <Route path="/products" element={<ProductCatalogPage />} />
      <Route path="/products/:categorySlug" element={<ProductCatalogPage />} />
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
