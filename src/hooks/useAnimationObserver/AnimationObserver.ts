import { useEffect, useState, useRef, MutableRefObject } from "react";

interface IntersectionObserverOptions extends IntersectionObserverInit { }

export const useOnScreen = <T extends Element>(
    options?: IntersectionObserverOptions
): [MutableRefObject<T | null>, boolean] => {
    const ref = useRef<T | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [hasBeenVisible, setHasBeenVisible] = useState(false); // Estado que controla si ya fue visible

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !hasBeenVisible) {
                setIsVisible(true);
                setHasBeenVisible(true);
            }
        }, options);

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ hasBeenVisible]);

    return [ref, isVisible];
};
