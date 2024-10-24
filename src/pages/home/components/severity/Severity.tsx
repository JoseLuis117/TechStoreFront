import { Product } from "../../../../interfaces/products.interface";

export const getSeverity = (product:Product) => {
    switch (product.productStatus.name) {
        case 'In stock':
            return 'success';

        case 'Low stock':
            return 'warning';

        case 'Out of stock':
            return 'danger';

        default:
            return null;
    }
};