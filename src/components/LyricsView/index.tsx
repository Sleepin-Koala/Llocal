import { invoke } from "@tauri-apps/api/core";
import { LucideSidebarClose } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getCoreStore } from "../../stores/core";
import { usePlayerStore } from "../../stores/playerStore";
import { SyncedLyrics } from "./components/SyncedLyrics";
import { LyricsData } from "./types";





export default function LyricsView(){
    const navigate = useNavigate()
    const current_track = usePlayerStore(p=>p.current_track)
    const [Lyrics , setLyrics] = useState<LyricsData | null>(null);

    

    async function getLy(){

        if (!current_track) return;
        const t : LyricsData = await invoke("get_lyrics" , {"musicPath": current_track.file_path , "lyricsType" : "SYNCED"})
        setLyrics(t)

    }

    useEffect(()=>{
        getLy()
    } , [current_track])


    return(
        <div className="flex flex-col w-full h-full">
            <div className="flex justify-end p-3">
                <LucideSidebarClose rotate={180} className="text-muted hover:text-primary cursor-pointer" onClick={()=>navigate(-1)}/>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center overflow-y-auto">
            <LyricsFrame lyricsData={Lyrics}/>
            </div>
        </div>
    )
}

function LyricsFrame({lyricsData} : {lyricsData : LyricsData | null}){
    if (!lyricsData) return <div>Lyrics not found</div>
    if (lyricsData.kind =="Synced") return <SyncedLyrics data={lyricsData.data}/>
    // if (LyricsData.kind =="Plain") return <SyncedLyrics data={LyricsData.data}/>
}
