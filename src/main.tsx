import ReactDOM from "react-dom/client";
import "./styles/global.css";
import "./styles/theme.css";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { AppLayout } from "./Applayout";
import { NavigationPath } from "./stores/core";
import LibraryView from "./components/LibraryView";
import AlbumsView from "./components/AlbumsView";
import ArtistsView from "./components/ArtistsView";
import SettingsView from "./components/SettingsView";
import SearchView from "./components/SearchView";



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
      },
      {
        path: NavigationPath.Albums,
        Component: AlbumsView
      },
      {
        path: NavigationPath.Artists,
        Component: ArtistsView
      },
      {
        path: NavigationPath.settings,
        Component: SettingsView
      },
      {
        path: NavigationPath.Search,
        Component: SearchView
      }
    ]
  }
])


ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <RouterProvider router={router}/>
);
