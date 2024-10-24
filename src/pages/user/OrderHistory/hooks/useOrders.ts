import { useEffect, useState } from "react";
import { Order } from "../../../../interfaces/orders.interface";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { getOrdersByCustomerId } from "../services/getOrdersByCustomerId";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";

export function useOrders() {
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const dispatch = useDispatch();
    const [orders, setOrders] = useState<Order[]>();
    const [visible, setVisible] = useState<boolean>(false);
    const [order, setOrder] = useState<Order>();
    useEffect(() => {
        getOrdersByCustomerId({ token })
            .then(ordersOrToken =>
                Array.isArray(ordersOrToken) ?
                    setOrders(ordersOrToken)
                    : dispatch(updateAccessToken(ordersOrToken))
            )
    }, [token])
    const seeMoreInfo = (order: Order) => {
        setOrder({ ...order });
        setVisible(true);
    };
    const closeModal = ()=>{
        setVisible(false);
    }
    return {
        orders,
        visible,
        order,
        seeMoreInfo,
        closeModal
    }
}