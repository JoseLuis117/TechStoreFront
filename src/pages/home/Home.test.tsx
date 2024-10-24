import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { Home } from './Home';
import { act } from 'react';
import { carruselData } from './mock/mockCarruselData';

describe("Home page", () => {
    test("Should translate the carrusel at the next image", () => {
        render(<Home />);

        const nextButtonCarrusel = screen.getAllByTestId('nextCarruselButton');
        const carrusel = screen.getByTestId('carrusel');

        act(() => {
            fireEvent.click(nextButtonCarrusel[0]);
        });

        expect(carrusel).toBeInTheDocument();

        carruselData.length === 1 ?
            expect(carrusel).toHaveStyle('transform:translateX(-0vw)')
            :
            expect(carrusel).toHaveStyle('transform:translateX(-100vw)');
    })
    test("Should translate the carrousel at the start after clicked the button next of the last image", () => {
        render(<Home />);

        const nextButtonCarrusel = screen.getAllByTestId('nextCarruselButton');
        const carrusel = screen.getByTestId('carrusel');

        act(() => {
            nextButtonCarrusel.forEach(nextButton => {
                fireEvent.click(nextButton)
            })
        });

        expect(carrusel).toBeInTheDocument();
        expect(carrusel).toHaveStyle('transform:translateX(-0vw)');
    })

    test("Should translate the carrusel at the prev image", () => {
        render(<Home />);

        const nextButtonCarrusel = screen.getAllByTestId('nextCarruselButton');
        const prevButtonCarrusel = screen.getAllByTestId('prevCarruselButton');

        const carrusel = screen.getByTestId('carrusel');

        act(() => {
            fireEvent.click(nextButtonCarrusel[0]);
            fireEvent.click(prevButtonCarrusel[1]);
        });

        expect(carrusel).toBeInTheDocument();
        expect(carrusel).toHaveStyle('transform:translateX(-0vw)');
    })

    test("Should translate the carrousel at the end after clicked the button prev of the first image", () => {
        render(<Home />);

        const prevButtonCarrusel = screen.getAllByTestId('prevCarruselButton');
        const carrusel = screen.getByTestId('carrusel');

        act(() => {
            fireEvent.click(prevButtonCarrusel[0]);
        });

        expect(carrusel).toBeInTheDocument();
        expect(carrusel).toHaveStyle(`transform:translateX(-${(carruselData.length - 1) * 100}vw)`);
    })
})