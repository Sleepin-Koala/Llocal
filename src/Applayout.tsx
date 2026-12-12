import { Outlet, useNavigate } from "react-router";
import { getCoreStore } from "./stores/core";
import { handleNavigation } from "./utils/navigation";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/Topbar";
import { PlayerBar } from "./components/Playerbar";
import { HandleTogglePlay } from "./services/handlers";
import { usePlayerStore } from "./stores/playerStore";
import { useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { VOLUME_KEY } from "./stores/const";
import { Volume } from "lucide-react";

export function AppLayout() {
  console.log("App layout a change")
  const { current_path, setCurrentPath } = getCoreStore();
  const AudioStore = usePlayerStore();
  const navigate = useNavigate();


  async function getPostion(){
    const p : number = await invoke("get_position");
    AudioStore.set_current_time(p);
  }


  useEffect(()=> {
    console.log(AudioStore.current_time)
    if (!AudioStore.is_playing) return;
    let id = setInterval(getPostion, 500);
    return ()=>clearInterval(id)
  } , [AudioStore.is_playing])

  useEffect(()=>{
    AudioStore.set_volume(Number(localStorage.getItem(VOLUME_KEY)))
  } , [])




  return (
    <div className="grid 
    grid-cols-[var(--layout-sidebar-width)_minmax(0,1fr)] 
    grid-rows-[minmax(0,1fr)_var(--layout-player-height)] 
    h-screen bg-(--color-bg)">

      <div className="col-start-1 row-start-1">
        <Sidebar currentPath={current_path} navigation={() => handleNavigation(current_path, navigate, setCurrentPath)} />
      </div>

      {/* Main Container */}
      <div className="col-start-2 row-start-1 flex flex-col min-h-0 min-w-0">
        <TopBar />
        <main className="flex-1 min-h-0 overflow-y-auto px-(--layout-gutter) scrollbar-gutter-stable">
          <Outlet />
        </main>

      </div>

      {/* player bar */}
      <PlayerBar onTogglePlay={HandleTogglePlay} isPlaying={AudioStore.is_playing} duration={AudioStore.duration} 
      current_time={AudioStore.current_time}/>




    </div>
  );
}