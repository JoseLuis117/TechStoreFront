import { ReactNode, useEffect, useRef, useState } from 'react';

const SmoothScrollComponent = ({ children }: { children: ReactNode }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [scrollQueue, setScrollQueue] = useState(0); // Acumulador para el scroll pendiente

    useEffect(() => {
        // Función de interpolación para simular el easing (facilitación)
        const easeOutQuad = (t: number) => t * (2 - t);

        const smoothScroll = (amount: number) => {
            const scrollContainer = scrollContainerRef.current;

            if (!scrollContainer) return;

            const startScrollTop = scrollContainer.scrollTop;
            const targetScrollTop = startScrollTop + amount;
            const totalDistance = amount;
            const scrollDuration = 800; // Duración total en milisegundos
            const stepTime = 16; // Tiempo entre frames (~60 FPS)
            const maxSteps = scrollDuration / stepTime;
            let currentStep = 0;

            const performScroll = () => {
                currentStep += 1;
                const progress = currentStep / maxSteps;
                const easedProgress = easeOutQuad(progress); // Aplicar easing al progreso

                const scrollPosition = startScrollTop + easedProgress * totalDistance;
                scrollContainer.scrollTo(0, scrollPosition);

                if (currentStep < maxSteps) {
                    requestAnimationFrame(performScroll);
                } else {
                    // Al finalizar, si hay más scroll en la cola, iniciamos otra animación
                    if (scrollQueue !== 0) {
                        const nextAmount = scrollQueue;
                        setScrollQueue(0); // Resetear el acumulador
                        smoothScroll(nextAmount); // Ejecutar el siguiente scroll acumulado
                    }
                }
            };

            performScroll();
        };

        const handleScroll = (event: WheelEvent) => {
            event.preventDefault();

            const scrollAmount = event.deltaY * 4; // Aumentar el multiplicador (de 3 a 5)

            if (scrollQueue === 0) {
                // Si no hay scroll en la cola, ejecutamos el nuevo scroll inmediatamente
                smoothScroll(scrollAmount);
            } else {
                // Si ya hay un scroll en proceso, acumulamos el nuevo desplazamiento
                setScrollQueue(scrollQueue + scrollAmount);
            }
        };

        const scrollContainer = scrollContainerRef.current;
        if (scrollContainer) {
            scrollContainer.addEventListener('wheel', handleScroll, { passive: false });
        }

        return () => {
            if (scrollContainer) {
                scrollContainer.removeEventListener('wheel', handleScroll);
            }
        };
    }, [scrollQueue]); // Dependemos de scrollQueue para actualizar los valores acumulados

    return (
        <div
            ref={scrollContainerRef}
            style={{ overflowY: 'auto', height: '100vh' }}
        >
            {children}
        </div>
    );
};

export default SmoothScrollComponent;
