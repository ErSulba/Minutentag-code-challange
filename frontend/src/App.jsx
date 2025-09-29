import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import ProductListingPage from "./views/product-list-page";
import Product from "./views/product-page";

function App() {
  return (
    <Routes>
      <Route exact path="/products" element={<ProductListingPage />} />
      <Route path="/product/:productSlug" element={<Product />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  );
}

export default App;
