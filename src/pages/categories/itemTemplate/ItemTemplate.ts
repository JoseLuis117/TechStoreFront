import { Product } from "../../../interfaces/products.interface";
import { GridItem } from "../gridItem/GridItem";
import { listItem } from "../ListItem/ListItem";

export const itemTemplate = (product: Product, layout: "grid" | "list" | (string & Record<string, unknown>) | undefined, index: number) => {
    if (!product) {
        return;
    }

    if (layout === 'list') return listItem(product, index);
    else if (layout === 'grid') return GridItem(product);
};