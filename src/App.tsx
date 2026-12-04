// App.tsx
import { createBrowserRouter, Navigate, RouterProvider, Outlet, useNavigate } from "react-router"
import Library from "./components/LibraryView";
import { getCoreStore, NavigationPath } from "./stores/core";
import { FirstTimeView } from "./components/FirstTimeView";
import { AppLayout } from "./Applayout";







function FirstView(){
  const is_first_launch = getCoreStore((s)=>s.first_launch)
  if (is_first_launch) return <FirstTimeView/>
  return <Navigate to="/library" replace />
}



const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <FirstView/>,
      },

      {
        path: NavigationPath.Library,
        Component: Library
      }
    ]
  }
])



export default function App() {
  return <RouterProvider router={router} />;
}
