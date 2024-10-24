import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { Badge } from './Badge';
import { MdOutlineShoppingCart } from "react-icons/md";

describe("Badge component", () => {
    test("Should have quantity and children", () => {
        const {getByText, getByTestId} = render(
            <Badge quantity={5}>
                <MdOutlineShoppingCart data-testid="badgeIcon"/>
            </Badge>
        );
        const quantity = getByText('5');
        const badgeIcon = getByTestId('badgeIcon');
        expect(quantity).toBeInTheDocument();
        expect(badgeIcon).toBeInTheDocument();
    })
})