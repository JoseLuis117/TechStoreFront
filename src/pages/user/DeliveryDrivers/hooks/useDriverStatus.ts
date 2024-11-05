import { useEffect, useState } from "react";
import { DriverStatusInterface } from "../../../../interfaces/driverStatus.interface";
import { getAllDeliveryDriverStatus } from "../services/getAllDeliveryDriverStatus";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { updateAccessToken } from "../../../../redux/slices/customerSlice";
import { updateDriverStatusService } from "../services/updateDriverStatus";
import { DeliveryDrivers } from "../../../../interfaces/deliveryDrivers.interface";
import { UpdateDriverStatusProps } from "../components/UpdateDriverStatusForm";

export function useDriverStatus({ updateDriver, closeModal, driver }: UpdateDriverStatusProps) {
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const [driverStatus, setDriverStatus] = useState<DriverStatusInterface[]>();
    const dispatch = useDispatch();
    useEffect(() => {
        getAllDeliveryDriverStatus({ token })
            .then(({ driverStatus, accessToken }) => {
                !accessToken ? setDriverStatus(driverStatus) : dispatch(updateAccessToken(accessToken));
            })
    }, [token])
    const updateDriverStatus = async ({ deliveryDriverStatus }: { deliveryDriverStatus: DriverStatusInterface }) => {
        const { id_driver } = driver;
        const { id_driver_status } = deliveryDriverStatus;
        const { driverStatus, accessToken } = await updateDriverStatusService({ id_driver_status, id_driver, token });
        if (!accessToken) {
            updateDriver({ newDriver: driverStatus })
            closeModal();
        } else {
            dispatch(updateAccessToken(token))
        }
    }
    return {
        driverStatus,
        updateDriverStatus
    }
}