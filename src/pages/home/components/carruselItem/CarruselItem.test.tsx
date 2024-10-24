import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { CarruselItem } from './CarruselItem';
import { CarruselItemProps } from '../../interfaces/Carrusel.interface';
import { CarruselContext } from '../../Home';
import { act } from 'react';
const mockProps: CarruselItemProps = {
    id: 1,
    description: 'Descripción del producto',
    title: 'Título del producto',
    img: 'img/producto.png',
    overlayImg: 'img/overlay.png',
};

const mockContextValue = {
    change: jest.fn(),
    actualId: 1
};
describe("CarruselItem", () => {
    test("Should have description, img, overlayImg, title, id props", () => {
        render(
            <CarruselContext.Provider value={mockContextValue}>
                <CarruselItem props={mockProps} />
            </CarruselContext.Provider>
        );
        const overlayImage = screen.getByAltText('bg');

        const productImg = screen.getByAltText(mockProps.img);

        expect(productImg).toBeInTheDocument();
        expect(productImg).toHaveAttribute('src', mockProps.img);

        expect(overlayImage).toBeInTheDocument();
        expect(overlayImage).toHaveAttribute('src', mockProps.overlayImg);

        expect(screen.getByText(mockProps.description)).toBeInTheDocument();
        expect(screen.getByText(mockProps.title)).toBeInTheDocument();
    })
    test("Should call change function with next prop", () => {
        render(
            <CarruselContext.Provider value={mockContextValue}>
                <CarruselItem props={mockProps} />
            </CarruselContext.Provider>
        );
        const nextButton = screen.getByTestId('nextCarruselButton');
        expect(nextButton).toBeInTheDocument();
        act(() => {
            fireEvent.click(nextButton);
        });
        expect(mockContextValue.change).toHaveBeenCalled();
        expect(mockContextValue.change).toHaveBeenCalledWith('next');
    });
    test("Should call change function with prev prop", () => {
        render(
            <CarruselContext.Provider value={mockContextValue}>
                <CarruselItem props={mockProps} />
            </CarruselContext.Provider>
        );
        const nextButton = screen.getByTestId('prevCarruselButton');
        expect(nextButton).toBeInTheDocument();
        act(() => {
            fireEvent.click(nextButton);
        });
        expect(mockContextValue.change).toHaveBeenCalled();
        expect(mockContextValue.change).toHaveBeenCalledWith('prev');
    });
})