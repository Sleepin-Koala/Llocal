import { NavigateFunction } from "react-router";
import { getCoreStore, NavigationPath } from "../stores/core";


export const handleNavigation = (targetPath: NavigationPath , navigator: NavigateFunction , pathSetter: (path: NavigationPath)=>void ) => {
    pathSetter(targetPath); 
    navigator(targetPath);      
  };