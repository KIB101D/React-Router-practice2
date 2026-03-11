import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import SearchPage from "./pages/SearchPage";

import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "details/:productId", element: <ProductDetails /> },
      { path: "search", element: <SearchPage /> },
      { path: "login", element: <LoginPage /> },
      // { path: "*", element: <NotFoundPage /> },
      { path: "*", element: <Navigate to={"/"} /> }, // replace at the end is better, but not necessary
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
