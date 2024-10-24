import { renderHook } from "@testing-library/react"
import { useProducts } from "./useProducts"
import { ProductServiceImpl } from "../../pages/auth/register/services/productsService/productServiceImpl";
// Mock de los datos que usará el servicio
const mockProducts = [
    { id: 1, name: "Product 1", price: 100 },
    { id: 2, name: "Product 2", price: 200 },
];

// Mock del servicio
jest.mock("../../services/productsService/productServiceImpl");

describe("useProducts", () => {
    beforeEach(() => {
        (ProductServiceImpl as jest.Mock).mockImplementation(() => {
            return {
                getProducts: jest.fn(() => mockProducts),
            };
        });
    });
    test("Should initialice products state", () => {
        const { result } = renderHook(() => useProducts());
        expect(result.current.products).toEqual(mockProducts);
    })
})