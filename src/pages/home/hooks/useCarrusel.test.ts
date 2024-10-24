import { renderHook, act } from '@testing-library/react';
import { useCarrusel } from './useCarrusel';
import { carruselData } from '../mock/mockCarruselData';

jest.useFakeTimers(); // Para controlar el `setInterval` en pruebas

describe('useCarrusel hook', () => {
    test('should start with actualId 0', () => {
        const { result } = renderHook(() => useCarrusel());

        expect(result.current.actualId).toBe(0); // Al iniciar el hook, actualId debe ser 0
    });

    test('should increment actualId when "next" is called', () => {
        const { result } = renderHook(() => useCarrusel());

        act(() => {
            result.current.change('next');
        });

        expect(result.current.actualId).toBe(1); // Debe pasar de 0 a 1
    });

    test('should decrement actualId when "prev" is called', () => {
        const { result } = renderHook(() => useCarrusel());

        act(() => {
            result.current.change('prev');
        });

        expect(result.current.actualId).toBe(carruselData.length - 1); // Si está en 0, al ir a 'prev' debe ir al último
    });

    test('should loop back to the first item after the last item on next', () => {
        const { result } = renderHook(() => useCarrusel());

        // Simulamos que estamos en el último ítem
        act(() => {
            result.current.change('next'); // Primer next (de 0 a 1)
            result.current.change('next'); // Segundo next (de 1 a 2)
            result.current.change('next'); // Tercer next (de 2 a 3)
            result.current.change('next'); // Cuarto next (regresa a 0 por el %)
        });

        expect(result.current.actualId).toBe(0); // Se regresa al primer elemento
    });

    test('should automatically change actualId every 3 seconds', () => {
        const { result } = renderHook(() => useCarrusel());

        // Simular el paso del tiempo
        act(() => {
            jest.advanceTimersByTime(3000); // Avanza 3 segundos
        });

        expect(result.current.actualId).toBe(1); // Después de 3 segundos, debe avanzar al siguiente

        act(() => {
            jest.advanceTimersByTime(3000); // Avanza otros 3 segundos
        });

        expect(result.current.actualId).toBe(2); // Después de otros 3 segundos, debe avanzar de nuevo
    });

    test('should clean up interval on unmount', () => {
        const clearIntervalSpy = jest.spyOn(global, 'clearInterval'); // Espiar clearInterval

        //Cuando se monta por primera vez se ejecuta el effect entonces se llama una vez el cleanInterval
        const { unmount } = renderHook(() => useCarrusel());

        //Luego de 3 segudnos se vuelve a ejecutar el interval, entonces se llamo 2 veces
        act(() => {
            jest.advanceTimersByTime(3000); // Simula que ha pasado tiempo para que el intervalo se dispare
        });
        unmount(); // Desmontar el hook, lo que debería activar el clearInterval

        // Verificar que el `clearInterval` fue llamado al desmontar
        expect(clearIntervalSpy).toHaveBeenCalledTimes(2);

        clearIntervalSpy.mockRestore(); // Restaurar el comportamiento original de clearInterval
    });
});
