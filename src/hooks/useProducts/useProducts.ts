import { useEffect, useMemo, useState } from "react";
import { Product } from "../../interfaces/products.interface";
import { ProductServiceImpl } from "../../services/data/ProductService";

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([]);

    const productService = useMemo(() => new ProductServiceImpl(), []);

    useEffect(() => {
        async function getAllProducts() {
            const fetchedProducts = await productService.getProducts();
            setProducts(fetchedProducts);
        }
        getAllProducts();
    }, [productService]);

    return {
        products
    }
}