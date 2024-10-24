import '@testing-library/jest-dom';
import { render } from "@testing-library/react"
import { Error404Page } from "./Error404Page"

describe("Error404Page", () => {
    test("Should show error page texts", () => {
        const { getByText, getByAltText } = render(<Error404Page />);
        expect(getByText('Lo sentimos mucho')).toHaveTextContent('Lo sentimos mucho');
        expect(getByText('La página que estas buscando no ha sido encontrada')).toHaveTextContent('La página que estas buscando no ha sido encontrada');
        expect(getByText('Posibles razones')).toHaveTextContent('Posibles razones:');
        expect(getByText('La dirección no ha sido escrita correctamente')).toHaveTextContent('La dirección no ha sido escrita correctamente');
        expect(getByText('El enlace esta roto')).toHaveTextContent('El enlace esta roto');
        expect(getByAltText('404Robot')).toBeInTheDocument();
    })
    test("Should render the logo", () => {
        const { getByAltText } = render(<Error404Page />);
        const image404 = getByAltText('TechStore Logo');
        expect(image404).toBeInTheDocument();
        expect(image404.getAttribute('src')).toEqual(expect.any(String));
    })
})