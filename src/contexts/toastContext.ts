import { createContext} from "react";
import { ToastContextTypes } from "../interfaces/ToastContext.interface";


export const toastContext = createContext<ToastContextTypes | null>(null);