import { Navigate } from "react-router"
import { FirstTimeView } from "./FirstTimeView"
import { getCoreStore } from "../stores/core"

export function StartupView(){
  const is_first_launch = getCoreStore((s)=>s.first_launch)
  if (is_first_launch) return <FirstTimeView/>
  return <Navigate to="/library" replace />
}