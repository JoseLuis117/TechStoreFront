import { useContext } from "react";

import { SpeedDial } from "primereact/speeddial";

import { cartContext } from "../../contexts/cartContext";
import { useToggleDarkMode } from "../layoutHeader/hooks/useToggleDarkmode";
import styles from './speedDial.module.css';

export const FloatMenu = () => {
    const { visibleRight, setVisibleRight } = useContext(cartContext)!;

    const {change} = useToggleDarkMode();
    const items = [
        {
            label: 'User',
            icon: 'pi pi-user',
            command: () => {
                window.location.href = 'http://localhost:5173/user';
            }
        },
        {
            label: 'Darkmode',
            icon: 'pi pi-moon',
            command: () => {
                change();
            }
        },
        {
            label: 'Cart',
            icon: 'pi pi-shopping-cart',
            command: () => {
                setVisibleRight(!visibleRight);
            }
        },
        {
            label: 'Home',
            icon: 'pi pi-home',
            command: () => {
                window.location.href = 'http://localhost:5173/#home';
            }
        }
    ];

    return (
        <div style={{ height: "500px" }}>
            <SpeedDial
                model={items}
                radius={120}
                type="quarter-circle"
                direction="up-left"
                style={{ right: 0, bottom: 0 }}
                className={`pointer-events-auto ${styles.customSpeedDial}`}
            />
        </div>
    )
}