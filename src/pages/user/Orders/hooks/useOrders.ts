import { createContext, Dispatch, SetStateAction, useEffect, useState } from "react";
import { Order } from "../../../../interfaces/orders.interface";
import { getAllOrders } from "../services/getAllOrders";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";

export const refreshOrdersContext = createContext<{ setRefreshOrders: Dispatch<SetStateAction<boolean>> } | undefined>(undefined);
export function useOrders() {

    const [refreshOrders, setRefreshOrders] = useState<boolean>(false);

    const [orders, setOrders] = useState<Order[]>([]);
    const { accessToken } = useSelector((state: RootState) => state.userReducer);
    const dispatch = useDispatch();
    useEffect(() => {
        getAllOrders({ accessToken })
            .then(orderOrAccessToken => {
                Array.isArray(orderOrAccessToken)?setOrders(orderOrAccessToken):dispatch(updateAccessToken(orderOrAccessToken));
            })
    }, [accessToken, refreshOrders])

    return {
        orders,
        refreshOrdersContext,
        setRefreshOrders
    }
}