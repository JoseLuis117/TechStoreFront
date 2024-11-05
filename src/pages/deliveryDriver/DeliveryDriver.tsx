import { useUser } from "../../hooks/useUser/useUser"
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { BreadCrumbCustom } from "./components/BreadCrumb/BreadCrumbCustom";
import { Menu } from "./components/menu/Menu";
import { Header } from "../../components/layoutHeader/components/header/Header";
import { useToggleDarkMode } from "../../components/layoutHeader/hooks/useToggleDarkmode";
import { cartContext } from "../../contexts/cartContext";
import { Navbar } from "../../components/layoutHeader/components/navbar/Navbar";
import { CartSidebar } from "../../components/layoutHeader/components/cartSidebar/CartSidebar";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

export const DeliveryDriverPage = () => {
    const { accessToken, deliveryDriver } = useSelector((state: RootState) => state.driverReducer);
    const [items, setItems] = useState([{ label: 'User' }]);
    const [visibleRight, setVisibleRight] = useState<boolean>(false);
    const location = useLocation();
    const navigate = useNavigate();
    useEffect(() => {
        let label: string = '';
        const path = location.pathname.replace('delivery-driver/', '').replace('/', '')
        switch (path) {
            /* case 'order-history':
                label = 'Order History'
                break;
            case 'settings':
                label = "Settings"
                break;
            case 'orders':
                label = "Orders"
                break;
            case 'buy':
                label= 'Buy'
                break; */
            default:
                label = "Details"
                break;
        }

        setItems([{ label: 'User' }, { label }])
        if (!accessToken) {
            console.log(accessToken)
            navigate("/auth/login")
        }
    }, [location.pathname])
    const { change } = useToggleDarkMode();

    return (
        <>
            <cartContext.Provider value={{ visibleRight, setVisibleRight }}>
                <Header change={change} />
                <Navbar />
                {/* <CartSidebar /> */}
            </cartContext.Provider>
            <main className="py-4 min-h-screen bg-[var(--surface-b)]">
                <div className="container m-auto">
                    <BreadCrumbCustom items={items} />
                    <div>
                        <h2 className="text-5xl my-8">My Account</h2>
                    </div>
                    <div className="flex gap-12 w-full">
                        <div>
                            <Menu />
                        </div>
                        <div className="bg-[var(--surface-a)] w-full rounded-lg shadow-lg">
                            <Outlet />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}
