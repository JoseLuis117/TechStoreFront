import { Outlet } from "react-router-dom";
import { Navbar } from "./components/navbar/Navbar";
import { FloatMenu } from "../speedDial/SpeedDial";
import { useToggleDarkMode } from "./hooks/useToggleDarkmode";
import { useShowSpeedDial } from "./hooks/useShowSpeedDial";
import { Header } from "./components/header/Header";
import { useState } from "react";
import { cartContext } from "../../contexts/cartContext";
import { CartSidebar } from "./components/cartSidebar/CartSidebar";

export default function LayoutHeader() {
    const [visibleRight, setVisibleRight] = useState<boolean>(false);
    const { change } = useToggleDarkMode();
    const { firstRender, handleScroll, isNotVisibleA, refA } = useShowSpeedDial();

    return (
        <div ref={refA} id="home">
            <cartContext.Provider value={{visibleRight, setVisibleRight}}>
                <div onScrollCapture={handleScroll}>
                    <Header change={change} />
                    <Navbar />
                </div>
                <div className={`fixed pointer-events-none ${firstRender ? 'top-52' : '-top-10'} right-10 min-h-screen min-w-[100vw] z-50 ${!isNotVisibleA ? 'animate-translate-r-c' : 'animate-hidden-r'}`}>
                    <FloatMenu />
                </div>
                <CartSidebar/>
            </cartContext.Provider>

            <Outlet />
        </div>
    )
}
