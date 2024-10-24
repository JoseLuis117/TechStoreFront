import { createContext } from "react";
import { CartContextProps } from "../interfaces/cartContext.interface";

export const cartContext = createContext<CartContextProps | null>(null);