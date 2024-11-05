import { Dropdown } from "primereact/dropdown"
import { FloatLabel } from "primereact/floatlabel"
import { useDriverStatus } from "../hooks/useDriverStatus"
import { useState } from "react";
import { DeliveryDrivers } from "../../../../interfaces/deliveryDrivers.interface";
import styles from './CustomDropdown.module.css';
import { ButtonCustomPrime } from "../../../../components/buttons/ButtonCustomPrime";
import { DriverStatusInterface } from "../../../../interfaces/driverStatus.interface";
export interface UpdateDriverStatusProps {
    updateDriver: ({ newDriver }: { newDriver: DeliveryDrivers }) => void,
    closeModal: () => void,
    driver: DeliveryDrivers
}
export const UpdateDriverStatusForm = ({ driver, closeModal, updateDriver }: UpdateDriverStatusProps) => {
    const [deliveryDriverStatus, setDeliveryDriverStatus] = useState<DriverStatusInterface>();
    const { driverStatus, updateDriverStatus } = useDriverStatus({ driver, closeModal, updateDriver });

    return (
        <div className="p-12">
            <h2 className='mb-8'>Update driver status</h2>
            <p>Actual status: {driver.driverStatus.name}</p>
            <FloatLabel className="w-full md:w-14rem mt-8">
                <Dropdown inputId="delivery-driver"
                    value={deliveryDriverStatus} onChange={(e) => setDeliveryDriverStatus(e.value)} options={driverStatus} optionLabel="name" className={`${styles.myCustomDropDown} w-full`} />
                <label htmlFor="delivery-driver">Change status</label>
            </FloatLabel>
            <div className="flex justify-between mt-4">
                <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
                <ButtonCustomPrime text="Change delivery driver" typeButton="NORMAL" onClick={()=>updateDriverStatus({deliveryDriverStatus:deliveryDriverStatus!})} />
            </div>
        </div>
    )
}
