import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./components/root/Root.jsx";
import Home from "./components/home/Home.jsx";
import Service from "./components/service/Service.jsx";
import Blogs from "./components/blogs/Blogs.jsx";
import About from "./components/about/About.jsx";
import Others from "./components/others/Others.jsx";
import Users from "./components/users/Users.jsx";
import User from "./components/user/User.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      { index: true, element: <Home></Home> },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        element: <Users></Users>,
      },
      { path: "service", element: <Service></Service> },
      { path: "blogs", element: <Blogs></Blogs> },
      { path: "about", element: <About></About> },
      { path: "others", element: <Others></Others> },
      {
        path: "users/:userId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        element: <User></User>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
