import { useContext, useMemo } from "react";
import { toastContext } from "../../context/toastContext";
import { ProductServiceImpl } from "../../services/data/ProductService"; 
import { ProductsCart } from "../../interfaces/products.interface";
import { useDispatch, useSelector } from "react-redux";
import { addProductToCart, deleteFromCart, incrementOrDecrementProductsInCart } from "../../redux/slices/cartSlice";
import { RootState } from "../../redux/store";

export function useCart() {
    const { toastBottomRight } = useContext(toastContext)!;
    const { products, subTotal } = useSelector((state: RootState) => state.cartReducer);
    const dispatch = useDispatch();

    const productService = useMemo(() => new ProductServiceImpl(), []);

    const addToCart = (e: any, product: ProductsCart): void => {
        dispatch(addProductToCart(product));
        showMessage(e);
    }

    const deleteProduct = (productId: number): void => {
        dispatch(deleteFromCart(productId));
    }
    const showMessage = (e: any):void => {
        toastBottomRight.current!.show({ severity: 'success', summary: 'Added to cart', life: 3000 });
    };
    const incremenetOrDecrementQuantity = ({ productId, incrementOrDecrementBy, productPrice }: { productId: number, incrementOrDecrementBy: number, productPrice: number }): void => {
        dispatch(incrementOrDecrementProductsInCart({ productId, incrementOrDecrementBy, productPrice }))
    }
    const productIsInCart = ({productId}:{productId:number}):boolean=>{
        return products.some(prod=>prod.id_product===productId);
    }
    return {
        addToCart,
        deleteProduct,
        incremenetOrDecrementQuantity,
        products,
        subTotal,
        productIsInCart
    }
}