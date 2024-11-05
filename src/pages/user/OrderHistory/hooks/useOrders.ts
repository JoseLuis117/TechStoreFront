import { useContext, useEffect, useState } from "react";
import { Order } from "../../../../interfaces/orders.interface";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { getOrdersByCustomerId } from "../services/getOrdersByCustomerId";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";
import { confirmDialog } from "primereact/confirmdialog";
import { deleteOrderByOrderId } from "../services/deleteOrderByOrderId";
import { toastContext } from "../../../../contexts/toastContext";

export function useOrders() {
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const [updateOrders, setUpdateOrders] = useState<boolean>();
    const dispatch = useDispatch();
    const [orders, setOrders] = useState<Order[]>();
    const [visible, setVisible] = useState<boolean>(false);
    const [order, setOrder] = useState<Order>();
    const { toastBottomRight } = useContext(toastContext)!;

    useEffect(() => {
        getOrdersByCustomerId({ token })
            .then(ordersOrToken =>
                Array.isArray(ordersOrToken) ?
                    setOrders(ordersOrToken)
                    : dispatch(updateAccessToken(ordersOrToken))
            )
    }, [token, updateOrders])
    const seeMoreInfo = (order: Order) => {
        setOrder({ ...order });
        setVisible(true);
    };
    const closeModal = () => {
        setVisible(false);
    }
    const deleteOrder = async ({ id_order }: { id_order: number }) => {
        const { status, message, accessToken } = await deleteOrderByOrderId({ id_order, token });
        if (!accessToken) {
            toastBottomRight.current!.show({ severity: status === 200 ? 'success' : 'error', summary: message, life: 1500 });
            setUpdateOrders(true);
        } else {
            dispatch(updateAccessToken(accessToken))
            toastBottomRight.current!.show({ severity: 'error', summary: 'Error, try again', life: 1500 });
        }
    }
    const confirmDelete = (order:Order) => {
        setOrder({...order});
        confirmDialog({
            message: 'Are you sure you want to delete the order? This action cannot be undone.',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
        });
    };
    return {
        orders,
        visible,
        order,
        seeMoreInfo,
        closeModal,
        deleteOrder,
        confirmDelete
    }
}