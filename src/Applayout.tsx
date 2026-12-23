import { Outlet } from "react-router";
import { getCoreStore } from "./stores/core";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/Topbar";
import { PlayerBar } from "./components/Playerbar";
import { changeVolumeTo, HandleNext, handlePostion, HandlePrevious, HandleTogglePlay } from "./services/handlers";
import { usePlayerStore } from "./stores/playerStore";
import { useEffect } from "react";
import { VOLUME_KEY } from "./stores/const";

export function AppLayout() {
  const theme = getCoreStore(p => p.theme);
  const AudioStore = usePlayerStore();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function handlePlaying(){
      if (!AudioStore.is_playing && AudioStore.current_index + 1 < AudioStore.queue.length) {
        HandleNext()
      }
  }



  useEffect(()=> {
    handlePlaying();
    let id = setInterval(handlePostion, 500);
    return ()=>clearInterval(id)
  } , [AudioStore.is_playing])

  useEffect(()=>{
    changeVolumeTo(Number(localStorage.getItem(VOLUME_KEY)))
  } , [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === "Space" || e.key === "MediaPlayPause") {
        if (!usePlayerStore.getState().current_track) return;
        e.preventDefault();
        HandleTogglePlay();
      } else if (e.key === "ArrowRight" || e.key === "MediaTrackNext") {
        e.preventDefault();
        HandleNext();
      } else if (e.key === "ArrowLeft" || e.key === "MediaTrackPrevious") {
        e.preventDefault();
        HandlePrevious();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);




  return (
    <div className="grid 
    grid-cols-[var(--layout-sidebar-width)_minmax(0,1fr)] 
    grid-rows-[minmax(0,1fr)_var(--layout-player-height)] 
    h-screen bg-bg">

      <div className="col-start-1 row-start-1">
        <Sidebar />
      </div>

      <div className="col-start-2 row-start-1 flex flex-col min-h-0 min-w-0">
        <TopBar />
        <main className="flex-1 min-h-0 overflow-y-auto px-(--layout-gutter) scrollbar-gutter-stable">
          <Outlet />
        </main>

      </div>

      {/* player bar */}
      <PlayerBar onTogglePlay={HandleTogglePlay} isPlaying={AudioStore.is_playing} duration={AudioStore.duration} 
      current_time={AudioStore.current_time} onNext={HandleNext} onPrevious={HandlePrevious}/>
    </div>
  );
}