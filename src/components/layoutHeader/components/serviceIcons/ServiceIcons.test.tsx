import '@testing-library/jest-dom';
import { render } from "@testing-library/react"
import { ServiceIcons } from "./ServiceIcons"
import { LiaShuttleVanSolid } from "react-icons/lia";

describe("Service Icons", () => {
    test("Should have one svg icon", () => {
        const { getByTestId } = render(
            <ServiceIcons title="Envios gratis" description="Más de 4 artículos">
                <LiaShuttleVanSolid data-testid="svg" />
            </ServiceIcons>
        );
        const svg = getByTestId('svg');
        expect(svg).toBeInTheDocument();
    })
    test("Should an p title, and an p text", () => {
        const { getByText } = render(<ServiceIcons title="Envios gratis" description="Más de 4 artículos">
            <LiaShuttleVanSolid />
        </ServiceIcons>);
        expect(getByText("Envios gratis")).toBeInTheDocument();
        expect(getByText("Más de 4 artículos")).toBeInTheDocument();
    })
})