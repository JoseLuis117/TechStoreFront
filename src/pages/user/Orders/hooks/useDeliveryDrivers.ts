import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { useContext, useEffect, useState } from "react";
import { getDeliveryDrivers } from "../../DeliveryDrivers/services/getDeliveryDrivers";
import { DeliveryDrivers } from "../../../../interfaces/deliveryDrivers.interface";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";
import { updateDeliveryDriver } from "../services/updateDeliveryDriver";
import { toastContext } from "../../../../contexts/toastContext";
import { refreshOrdersContext } from "./useOrders";


export function useDeliveryDrivers({ order_id }: { order_id: number }) {
    const { setRefreshOrders } = useContext(refreshOrdersContext)!
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const { toastBottomRight } = useContext(toastContext)!;
    const [deliveryDrivers, setDeliveryDrivers] = useState<DeliveryDrivers[]>();
    const dispatch = useDispatch();
    useEffect(() => {
        getDeliveryDrivers({ token, status: 1 })
            .then(drivers => {
                Array.isArray(drivers)?setDeliveryDrivers(drivers):dispatch(updateAccessToken(drivers))
            })
    }, [token])
    const changeDeliveryDriver = async ({ delivery_driver_id }: { delivery_driver_id: number }) => {
        const messageOrAccessToken = await updateDeliveryDriver({ delivery_driver_id, order_id, token })
        if (messageOrAccessToken === "Delivery Driver Updated") {
            toastBottomRight.current!.show({ severity: 'info', summary: messageOrAccessToken, life: 1500 });
        } else if (messageOrAccessToken === "Update error") {
            toastBottomRight.current!.show({ severity: 'error', summary: messageOrAccessToken, life: 1500 });
        } else {
            dispatch(updateAccessToken(messageOrAccessToken));
            toastBottomRight.current!.show({ severity: 'info', summary: "Pleas try again", life: 1500 });
        }
        setRefreshOrders(true);
    }
    return {
        deliveryDrivers,
        changeDeliveryDriver
    }
}