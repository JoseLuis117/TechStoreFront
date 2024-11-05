import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { IDeliveryDriverOrders } from "../../interfaces/deliveryDriverOrders.interface";
import { useContext, useEffect, useState } from "react";
import { getOrders } from "../../pages/deliveryDriver/orders/services/getOrders";
import { updateAccessToken } from "../../redux/slices/driverSlice";
import { confirmOrder } from "../../pages/deliveryDriver/orders/services/confirmOrder";
import { toastContext } from "../../contexts/toastContext";


export function useDriver() {
    const [orders, setOrders] = useState<IDeliveryDriverOrders[]>();
    const { accessToken: token, deliveryDriver } = useSelector((state: RootState) => state.driverReducer);
    const { toastBottomRight } = useContext(toastContext)!;
    const dispatch = useDispatch();
    useEffect(() => {
        getOrders({ id_driver: deliveryDriver.id_driver, token })
            .then((data) => {
                const { orders, status, message, accessToken } = data;
                if (!accessToken) {
                    setOrders(orders);
                    console.log(orders);
                } else {
                    dispatch(updateAccessToken(accessToken))

                }
            })
    }, [])
    const confirmDelivery = async ({ id_order }: { id_order: number }) => {
        const { status, accessToken } = await confirmOrder({ id_order, token })
        if (!accessToken) {
            if (status === 200) {
                setOrders(order =>
                    orders?.map(orderToUpdate =>{
                        if(id_order === orderToUpdate.id_order){
                            return {...orderToUpdate, orderStatus:{name:"Delivered"}}
                        }
                        return orderToUpdate;
                    })
                )
            }
        } else {
            toastBottomRight.current!.show({ severity: 'info', summary: "Pleas try again", life: 1500 });
            dispatch(updateAccessToken(accessToken));
        }
    }
    return {
        orders,
        confirmDelivery
    }
}