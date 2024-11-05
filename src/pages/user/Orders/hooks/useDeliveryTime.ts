import { useDispatch, useSelector } from "react-redux"
import { InfoTableProps } from "../components/InfoTable/InfoTable"
import { updateDeliveryTimeService } from "../services/updateDeliveryTime"
import { RootState } from "../../../../redux/store"
import { StatementSync } from "node:sqlite"
import { updateAccessToken } from "../../../../redux/slices/customerSlice"
import { useContext } from "react"
import { toastContext } from "../../../../contexts/toastContext"
import { Nullable } from "primereact/ts-helpers"

export function useDeliveryTime({ order, closeModal, updateRow }: InfoTableProps) {
    const { accessToken: token } = useSelector((state: RootState) => state.userReducer);
    const { toastBottomRight } = useContext(toastContext)!;

    const dispatch = useDispatch();
    const changeEstimatedDeliveryTime = async ({ estimated_delivery_time }: { estimated_delivery_time: Nullable<Date> }) => {
        if (!estimated_delivery_time) return;
        const isoDate = estimated_delivery_time.toISOString();
        
        const { order: newOrder, accessToken, message } = await updateDeliveryTimeService({ id_order: order.id_order, estimated_delivery_time:isoDate, token })
        if (!accessToken) {
            updateRow({ newOrder })
            toastBottomRight.current!.show({ severity: 'success', summary: "Delivery time updated", life: 1500 });
            closeModal();
        } else {
            toastBottomRight.current!.show({ severity: 'error', summary: "Pleas try again", life: 1500 });
            dispatch(updateAccessToken(accessToken))
        }
    }
    return {
        changeEstimatedDeliveryTime
    }
}