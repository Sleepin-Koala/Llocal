import ReactDOM from "react-dom/client";
import "./styles/global.css";
import "./styles/theme.css";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { AppLayout } from "./Applayout";
import { NavigationPath } from "./stores/core";
import LibraryView from "./components/LibraryView";



const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to={NavigationPath.Library} replace />,
      },

      {
        path: NavigationPath.Library,
        Component: LibraryView 
      }
    ]
  }
])


ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <RouterProvider router={router}/>
);
