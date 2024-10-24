import { useEffect, useLayoutEffect, useRef, useState } from "react";

export function useShowSpeedDial() {
    const [isNotVisibleA, setIsNotVisibleA] = useState(true);
    const [firstRender, setFirstRender] = useState(true);
    const refA = useRef<HTMLDivElement | null>(null);

    const handleScroll = () => {
        if (refA.current) {
            const rect = refA.current.getBoundingClientRect();
            const isVisible = rect.top <= -164;
            setIsNotVisibleA(!isVisible); // Se actualiza el estado dependiendo de si es visible
        }
    };

    // Se añade el evento de scroll cuando el componente se monta
    useEffect(() => {
        window.addEventListener("scroll", handleScroll);

        // Cleanup: remover el listener de scroll al desmontar el componente
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    useLayoutEffect(() => {
        setTimeout(() => {
            setFirstRender(false);
        }, 1000)
    }, [])
    return{
        refA,
        handleScroll,
        firstRender,
        isNotVisibleA
    }
}