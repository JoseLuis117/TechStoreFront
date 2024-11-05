import { FaRegUserCircle } from "react-icons/fa";
import { PiVanLight } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineHistory } from "react-icons/md";
import { LiaUserEditSolid } from "react-icons/lia";
import { LiaShippingFastSolid } from "react-icons/lia";

import styles from './menu.module.css';
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
export const Menu = () => {
    const location = useLocation()
    const { customer } = useSelector((state: RootState) => state.userReducer);
    const { deliveryDriver } = useSelector((state: RootState) => state.driverReducer);
    console.log(deliveryDriver?"/delivery-driver/orders":"/user/orders");
    
    return (
        <ul className="min-w-[180px] flex flex-col">
            <Link to={deliveryDriver?"/delivery-driver":"/user"} className="decoration-transparent text-inherit">
                <li className={`${location.pathname === "/user" ? styles.menuStyles : ''} flex items-center gap-2 rounded-sm px-4 py-3 w-full cursor-pointer`}>
                    <FaRegUserCircle />
                    <p>My details</p>
                </li>
            </Link>

            {customer.role_id !== 1 &&
                <>
                    
                    <Link to={deliveryDriver?"/delivery-driver/orders":"/user/orders"} className="decoration-transparent text-inherit">
                        <li className={`${location.pathname === "/user/orders" ? styles.menuStyles : ''} flex items-center gap-2 rounded-sm px-4 py-3 w-full cursor-pointer`}>
                            <PiVanLight />
                            <p>Orders</p>
                        </li>
                    </Link>
                </>
            }

            {customer.role_id === 1 &&
                <>
                    <Link to={"/user/delivery-orders"} className="decoration-transparent text-inherit">
                        <li className={`${location.pathname === "/user/delivery-orders" ? styles.menuStyles : ''} flex items-center gap-2 rounded-sm px-4 py-3 w-full cursor-pointer`}>
                            <LiaShippingFastSolid />
                            <p>Orders</p>
                        </li>
                    </Link>
                    <Link to={"/user/delivery-drivers"} className="decoration-transparent text-inherit">
                        <li className={`${location.pathname === "/user/delivery-drivers" ? styles.menuStyles : ''} flex items-center gap-2 rounded-sm px-4 py-3 w-full cursor-pointer`}>
                            <LiaUserEditSolid />
                            <p>Delivery drivers</p>
                        </li>
                    </Link>
                </>
            }

            <Link to={deliveryDriver?"/delivery-driver/settings":"/user/settings"} className="decoration-transparent text-inherit">
                <li className={`${location.pathname === "/user/settings" ? styles.menuStyles : ''} flex items-center gap-2 rounded-sm px-4 py-3 w-full cursor-pointer`}>
                    <IoSettingsOutline />
                    <p>Account settings</p>
                </li>
            </Link>

        </ul>
    )
}
