import { useContext, useEffect, useState } from "react";
import { DeliveryDrivers } from "../../../../interfaces/deliveryDrivers.interface";
import { getDeliveryDrivers } from "../services/getDeliveryDrivers";
import { useDispatch, useSelector } from "react-redux";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";
import { RootState } from "../../../../redux/store";
import { deleteDeliveryDriverService } from "../services/deleteDeliveryDriver";
import { toastContext } from "../../../../contexts/toastContext";

export function useDeliveryDrivers({ newDeliveryDriver }: { newDeliveryDriver: boolean }) {
    const [drivers, setDrivers] = useState<DeliveryDrivers[]>([]);
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const [loading, setLoading] = useState<boolean>(true);
    const { toastBottomRight } = useContext(toastContext)!;

    const dispatch = useDispatch();
    useEffect(() => {
        setLoading(true);
        getDeliveryDrivers({ token })
            .then(deliveryDrivers => {
                if (Array.isArray(deliveryDrivers)) {
                    setDrivers(deliveryDrivers);
                    setLoading(false);
                } else {
                    dispatch(updateAccessToken(deliveryDrivers))
                }
            });
    }, [token, newDeliveryDriver])
    const updateDriver = ({ newDriver }: { newDriver: DeliveryDrivers }) => {
        setDrivers(driver =>
            driver.map(driv =>
                driv.id_driver === newDriver.id_driver ? newDriver : driv
            )
        )
    }
    const deleteDeliveryDriver = async ({ id_driver }: { id_driver: number }) => {
        const { message, status, accessToken } = await deleteDeliveryDriverService({ id_driver, token });
        if (!accessToken) {
            setDrivers(driver =>
                driver.filter(driv =>
                    driv.id_driver !== id_driver
                )
            )
            toastBottomRight.current!.show({ severity: status === 400 ? "error" : "success", summary: message, life: 1500 });
        } else {
            dispatch(updateAccessToken(accessToken))
            toastBottomRight.current!.show({ severity: 'info', summary: "Pleas try again", life: 1500 });
        }
    }
    return {
        drivers,
        loading,
        updateDriver,
        deleteDeliveryDriver
    }
}