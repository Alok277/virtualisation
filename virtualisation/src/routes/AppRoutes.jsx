import { lazy, Suspense } from "react";
import PublicRoute from "./PublicRoute";
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import Layout from "../components/Layout";
const ProductList = lazy(() => import("../pages/ProductList"));
const Login = lazy(() => import("../pages/Login"));
const Cart = lazy(() => import("../pages/Cart"));
const ProductForm = lazy(() => import("../pages/ProductForm"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>
        {/* Private Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<ProductList />} />
          </Route>
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-product" element={<ProductForm />} />
        </Route>
      </Routes>
    </Suspense>
  );
};
export default AppRoutes;
