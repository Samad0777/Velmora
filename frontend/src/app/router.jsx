import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import Register from "../features/auth/pages/Register.jsx";
import Login from "../features/auth/pages/Login.jsx";
import Dashboard from "../features/admin/pages/Dashboard.jsx";
import Orders from "../features/admin/pages/Orders.jsx";
import Products from "../features/admin/pages/Products.jsx";
import AdminLayout from "../layouts/adminLayout/AdminLayout.jsx";
import Customers from "../features/admin/pages/Customers.jsx";
import AddProduct from "../features/admin/pages/AddProduct.jsx";

export const router = createBrowserRouter([
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <App />,
  },

  // protected routes for admin pages
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        path: "/admin",
        element: <Dashboard />,
      },
      {
        path: "/admin/products",
        element: <Products />,
      },
      {
        path: "/admin/orders",
        element: <Orders />,
      },
      {
        path: "/admin/customers",
        element: <Customers />,
      },
      {
        path: "/admin/products/add",
        element: <AddProduct />,
      },
    ],
  },
]);
