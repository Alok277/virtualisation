import { lazy, Suspense } from "react";
import PublicRoute from "./PublicRoute";
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import MainLayout from "../components/MainLayout";
import HeaderLayout from "../components/HeaderLayout";
const ProductList = lazy(() => import("../pages/ProductList"));
const Login = lazy(() => import("../pages/Login"));
const Signup = lazy(() => import("../pages/Signup"));
const ForgotPassword = lazy(() => import("../pages/ForgotPassword"));
const Cart = lazy(() => import("../pages/Cart"));
const ProductForm = lazy(() => import("../pages/ProductForm"));
const ResetPassword = lazy(() => import("../pages/ResetPassword"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
        {/* Private Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<ProductList />} />
          </Route>
          <Route path="/" element={<HeaderLayout />}>
            <Route path="/cart" element={<Cart />} />
            <Route path="/add-product" element={<ProductForm />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};
export default AppRoutes;
