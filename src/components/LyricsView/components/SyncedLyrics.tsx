import { useEffect, useState } from "react"
import { usePlayerStore } from "../../../stores/playerStore"



export function SyncedLyrics({data} : {data : [number, string][]}){

    const current_position = usePlayerStore(p=>p.current_time * 1000)
    
    let activeIdx = -1;

    for (let i = 0; i < data.length; i++) {
        if (data[i][0] <= current_position) activeIdx = i;
    }


    return(
        <div className="flex flex-col gap-1 text-2xl text-center font-bold">
        {data.map((v, index)=> (
            <div className={` ${index == activeIdx ?  "text-primary" : "text-muted"}`}>
                {v[1]}
            </div>
        ))}
        </div>
    )

}