import { AllProducts, Product } from "../../interfaces/products.interface";

export class ProductServiceImpl{
    public async getProducts():Promise<Product[]>{
        const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
        const res = await fetch(`${apiUrl}/api/products`);
        const resData:AllProducts = await res.json();
        const products:Product[] = resData.products;
        return products;
    }
}