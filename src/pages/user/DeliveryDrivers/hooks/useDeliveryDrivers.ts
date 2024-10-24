import { useEffect, useState } from "react";
import { DeliveryDrivers } from "../../../../interfaces/deliveryDrivers.interface";
import { getDeliveryDrivers } from "../services/getDeliveryDrivers";
import { useDispatch, useSelector } from "react-redux";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";
import { RootState } from "../../../../redux/store";

export function useDeliveryDrivers({newDeliveryDriver}:{newDeliveryDriver:boolean}) {
    const [drivers, setDrivers] = useState<DeliveryDrivers[]>([]);
    const { accessToken:token } = useSelector((state: RootState) => state.userReducer);
    const [loading, setLoading] = useState<boolean>(true);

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
    return {
        drivers,
        loading
    }
}