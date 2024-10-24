import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { PrimeReactContext } from "primereact/api";
import { useContext, useEffect } from "react";
import { toggelDark } from "../../../redux/slices/darkmodeSlice";

export function useToggleDarkMode(){
    const isDarkMode = useSelector((state: RootState) => state.isDarkMode.isDarkMode)
    const dispatch = useDispatch()
    const { changeTheme } = useContext(PrimeReactContext);
    
    const change = () => {
        if (changeTheme && !isDarkMode) {
            changeTheme('lara-light-blue', 'bootstrap4-dark-blue', 'theme-link')
        } else if (changeTheme) {
            changeTheme('bootstrap4-dark-blue', 'lara-light-blue', 'theme-link')
        }
        dispatch(toggelDark());

    };

    useEffect(() => {
        if (isDarkMode && changeTheme) {
            changeTheme('lara-light-blue', 'bootstrap4-dark-blue', 'theme-link');
        }
    }, [])
    return{
        change
    }
}