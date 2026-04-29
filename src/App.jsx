import {
  Route,
  createRoutesFromElements,
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import PageLayout from "./components/layout/PageLayout";
import { CartProvider } from "./context/CartProvider";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<PageLayout />}>
      <Route index element={<Navigate to="/products" />} />
      <Route path="products" element={<ProductPage />} />
      <Route path="products/:id" element={<ProductDetailPage />} />
    </Route>,
  ),
);

const App = () => {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
};

export default App;
