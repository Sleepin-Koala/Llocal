import { Outlet, useNavigate } from "react-router";
import { getCoreStore } from "./stores/core";
import { handleNavigation } from "./utils/navigation";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/Topbar";
import { PlayerBar } from "./components/Playerbar";

export function AppLayout() {
  const {current_path , setCurrentPath} = getCoreStore();
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-[var(--layout-sidebar-width)_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_var(--layout-player-height)] h-screen bg-(--color-bg)">
      <div className="col-start-1 row-start-1">
        <Sidebar currentPath={current_path} navigation={()=>handleNavigation(current_path , navigate,setCurrentPath)} />
      </div>

      {/* Main Container */}
      <div className="col-start-2 row-start-1 flex flex-col min-h-0 min-w-0">
        <TopBar />
        <main className="flex-1 min-h-0 overflow-y-auto px-(--layout-gutter) scrollbar-gutter-stable">
          <Outlet />
        </main>
      </div>

      <PlayerBar/>

  
    </div>
  );
}