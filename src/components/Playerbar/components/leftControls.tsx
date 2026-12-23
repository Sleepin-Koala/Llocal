import { LucideMicVocal } from "lucide-react";
import { VolumeExtra } from "./VolumeExtra";
import { NavLink , useLocation, useNavigate} from "react-router";
import { NavigationPath } from "../../../stores/core";


export default function LeftControls(){
    const {pathname} = useLocation();
    const navigate = useNavigate()


    return(
        <div className="flex gap-5">

            <NavLink to={NavigationPath.Lyrics} >
                <LucideMicVocal size={18} 
                onClick={()=>{pathname == NavigationPath.Lyrics ? navigate(-1): null}}
                className={` hover:text-primary cursor-pointer ${pathname == NavigationPath.Lyrics ? "text-accent" : "text-muted"}`}/>
            </NavLink>
            <VolumeExtra/>
        </div>
    )

}