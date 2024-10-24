import { useEffect, useState } from "react";
import { carruselData } from "../mock/mockCarruselData";

export function useCarrusel() {
    const [actualId, setActualId] = useState(0); // actualId debe empezar en 0 para el primer elemento
    // Función para cambiar el índice del carrusel
    const change = (direction: 'prev' | 'next') => {
        if (direction === 'next') {
            setActualId(prev => (prev + 1) % carruselData.length); // Avanza al siguiente
        } else {
            setActualId(prev => (prev - 1 + carruselData.length) % carruselData.length); // Retrocede al anterior
        }
    };
    useEffect(() => {
        const interval = setInterval(() => {
            setActualId(prev => (prev + 1) % carruselData.length); // Avanza automáticamente al siguiente
        }, 3000);
        return () => clearInterval(interval);
    }, [actualId]);

    return {
        actualId,
        change
    }
}