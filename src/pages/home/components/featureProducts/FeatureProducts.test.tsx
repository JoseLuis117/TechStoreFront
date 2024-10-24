import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { FeatureProducts} from './FeatureProducts';
import { ProductServiceImpl } from '../../../auth/register/services/productsService/productServiceImpl';
const mockProducts = [
    {
        id: "0j1k2l",
        code: "PRD004",
        name: "Smartwatch",
        description: "Fitness-focused smartwatch with heart-rate monitoring and GPS.",
        image: "img/audifonos.png",
        price: 199.99,
        category: "Wearables",
        quantity: 40,
        inventoryStatus: "INSTOCK",
        rating: 4.6
    },
    {
        id: "3m4n5o",
        code: "PRD005",
        name: "Gaming Mouse",
        description: "Ergonomic gaming mouse with customizable buttons and RGB lighting.",
        image: "img/audifonos.png",
        price: 49.99,
        category: "Accessories",
        quantity: 60,
        inventoryStatus: "INSTOCK",
        rating: 4.8
    }
];

jest.mock("../../../../services/productsService/productServiceImpl");

describe("FeatureProducts.tsx",()=>{
    beforeEach(() => {
        (ProductServiceImpl as jest.Mock).mockImplementation(() => {
            return {
                getProducts: jest.fn(() => mockProducts),
            };
        });
    });

    test("Should have 5 products",()=>{
        render(<FeatureProducts Products={mockProducts}/>);
        const products = screen.getAllByTestId('featureProduct');
        console.log(products.length);
        expect(products.length).toBe(mockProducts.length);
    })
    test("Should show 5 products in the grid",()=>{
        render(<FeatureProducts Products={mockProducts}/>);
        const products = screen.getAllByTestId('featureProduct');
        products.forEach((produc,index)=>{
            expect(produc).toHaveTextContent(mockProducts[index].name)
            expect(produc).toHaveTextContent(mockProducts[index].category)
        })
    })
})