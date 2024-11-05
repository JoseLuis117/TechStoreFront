import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Order } from "../../../../interfaces/orders.interface";
import { getAllOrders } from "../services/getAllOrders";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";
import { cancelOrderService } from "../services/cancelOrder";
import { toastContext } from "../../../../contexts/toastContext";
import { deleteOrderByOrderId } from "../../OrderHistory/services/deleteOrderByOrderId";

export const refreshOrdersContext = createContext<{ setRefreshOrders: Dispatch<SetStateAction<boolean>> } | undefined>(undefined);
export function useOrders() {

    const [refreshOrders, setRefreshOrders] = useState<boolean>(false);
    const { toastBottomRight } = useContext(toastContext)!;

    const [orders, setOrders] = useState<Order[]>([]);
    const { accessToken } = useSelector((state: RootState) => state.userReducer);
    const dispatch = useDispatch();
    useEffect(() => {
        getAllOrders({ accessToken })
            .then(orderOrAccessToken => {
                Array.isArray(orderOrAccessToken) ? setOrders(orderOrAccessToken) : dispatch(updateAccessToken(orderOrAccessToken));
            })
    }, [accessToken, refreshOrders])
    const cancelOrder = async ({ id_order }: { id_order: number }) => {
        const { accessToken: token } = await cancelOrderService({ id_order, token: accessToken });
        if (!token) {
            setRefreshOrders(!refreshOrders);
        } else {
            toastBottomRight.current!.show({ severity: 'error', summary: "Error, try again", life: 1500 });
            dispatch(updateAccessToken(accessToken))
        }
    }
    const deleteOrder = async ({ id_order }: { id_order: number }) => {
        const { status, message, accessToken: token } = await deleteOrderByOrderId({ id_order, token: accessToken });
        if (!token) {
            toastBottomRight.current!.show({ severity: status === 200 ? 'success' : 'error', summary: message, life: 1500 });
            setRefreshOrders(!refreshOrders);
        } else {
            dispatch(updateAccessToken(token))
            toastBottomRight.current!.show({ severity: 'error', summary: 'Error, try again', life: 1500 });
        }
    }
    const updateRow = async ({ newOrder }: { newOrder: Order }) => {
        setOrders(order =>
            orders.map(order =>
                order.id_order === newOrder.id_order ? newOrder : order
            )
        )
    }
    return {
        orders,
        refreshOrdersContext,
        setRefreshOrders,
        cancelOrder,
        deleteOrder,
        updateRow
    }
}