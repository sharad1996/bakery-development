import { RouterProvider, Route, createBrowserRouter } from "react-router-dom";

import ApplyLayout from "./components/layout/ApplyLayout.jsx";

import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

import Menu from "./pages/Menu.jsx";

import Home from "./pages/Home.jsx";
import SnacksProducts from "./pages/SnacksProducts.jsx";
import SweetProducts from "./pages/SweetProducts.jsx";
import BakeryProduct from "./pages/BakeryProduct.jsx";
import NamkeenProducts from "./pages/NamkeenProducts.jsx";
import Login from "./components/Login.jsx";

import Register from "./components/Register.jsx";
import Admin from "./components/Admin.jsx";
import User from "./components/User.jsx";

import { Toaster } from "react-hot-toast";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";

import PublicRoute from "./components/PublicRoute.jsx";
import AddProduct from "./pages/AddProduct.jsx";
import UpdateProduct from "./pages/UpdateProduct.jsx";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <ApplyLayout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "about", element: <About /> },
        {
          path: "contact",
          element: <Contact />,
        },

        { path: "/menu", element: <Menu /> },

        { path: "/namkeen", element: <NamkeenProducts /> },

        { path: "/sweets", element: <SweetProducts /> },

        { path: "/bakery", element: <BakeryProduct /> },

        { path: "/snacks", element: <SnacksProducts /> },

        {
          path: "/login",
          element: (

           <PublicRoute>
            <Login />
          </PublicRoute>
          ),
        },
        ,
        { path: "/register", element:  ( <PublicRoute> <Register /></PublicRoute> ) },

        {
          path: "/user",
          element: (
            <ProtectedRoute>
              <RoleRoute role="user">
                <User />
              </RoleRoute>
            </ProtectedRoute>
          ),
        },

        {
          path: "/admin",
          element: (
            <ProtectedRoute>
              <RoleRoute role="admin">
                <Admin />
              </RoleRoute>
            </ProtectedRoute>
          ),
        },

        {path:"/addproduct", element:<AddProduct />},

        {path:"/updateproduct/:id", element:<UpdateProduct />}
      ],
    },
  ]);

  return (
    <>
      <Toaster />
      <RouterProvider router={router}></RouterProvider>{" "}
    </>
  );
};

export default App;
