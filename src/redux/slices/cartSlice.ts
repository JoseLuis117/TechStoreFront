import { createSlice } from "@reduxjs/toolkit";
import { ProductsCart } from "../../interfaces/products.interface";

/* const initialState: Product[] = []; */
export interface InitialStateProps {
    products: ProductsCart[],
    subTotal: number
}
const initialState: InitialStateProps = loadFromLocalStorage();
const cart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addProductToCart: (state, { payload: product }) => {
            state.products.push(product);
            state.subTotal += product.prod_price;
            saveInLocalStorage(state);
            return state;
        },
        getCart: (state): InitialStateProps => {
            return state;
        },
        deleteFromCart: (state, { payload: productId }) => {
            const filterProducts = state.products.filter((product) => {
                if (product.id_product === productId) {
                    state.subTotal -= product.prod_price * product.totalInCart;
                    return false;
                }
                return true;
            })
            state.products = filterProducts;
            saveInLocalStorage(state)
            return state;
        },
        incrementOrDecrementProductsInCart: (state, { payload }) => {

            const incrementSubTotal = payload.productPrice * payload.incrementOrDecrementBy;

            state.subTotal += incrementSubTotal;

            state.products.map(prod => {
                if (prod.id_product === payload.productId) {
                    prod.totalInCart = payload.incrementOrDecrementBy > 0 ? prod.totalInCart + 1 : prod.totalInCart - 1;
                }
            })
            saveInLocalStorage(state);
            return state;
        },
        deleteCart: (state) => {
            state = {
                products:[],
                subTotal:0
            }
            saveInLocalStorage(state)
            return state;
        }
    }

})
function saveInLocalStorage(shoppingCart: InitialStateProps) {
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
}
function loadFromLocalStorage(): InitialStateProps {
    let shoppingCart: InitialStateProps = JSON.parse(localStorage.getItem("shoppingCart")!) || { products: [], subTotal: 0 };
    return shoppingCart;
}
export const { addProductToCart, getCart, deleteFromCart, incrementOrDecrementProductsInCart, deleteCart } = cart.actions
export default cart.reducer