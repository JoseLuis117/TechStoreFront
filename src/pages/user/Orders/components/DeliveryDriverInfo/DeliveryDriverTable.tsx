import { useState } from "react";
import { DeliveryDriver, Order } from "../../../../../interfaces/orders.interface";
import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime";
import { FloatLabel } from "primereact/floatlabel";
import { Dropdown } from "primereact/dropdown";
import styles from './CustomDropdown.module.css';
import { useDeliveryDrivers } from "../../hooks/useDeliveryDrivers";


export const DeliveryDriverInfo = ({ order, closeModal }: { order: Order, closeModal: () => void }) => {
    const [deliveryDriver, setDeliveryDriver] = useState<DeliveryDriver>(order.deliveryDriver);

    const { deliveryDrivers, changeDeliveryDriver } = useDeliveryDrivers({ order_id: order.id_order });

    const changeDriver = () => {
        changeDeliveryDriver({ delivery_driver_id: deliveryDriver.id_driver })
        closeModal();
    }
    return (
        <div className="p-12">
            <h2 className='mb-8'>Driver Information</h2>
            {
                deliveryDriver &&
                <div className="flex flex-col gap-4">
                    <div className="flex gap-2">
                        <h3 className="font-bold text-base">ID: </h3>
                        <p className="text-base">{deliveryDriver.id_driver}</p>
                    </div>
                    <div className="flex gap-2">
                        <h3 className="font-bold text-base">Name: </h3>
                        <p className="text-base">{deliveryDriver.first_name.concat(' ').concat(deliveryDriver.last_name)}</p>
                    </div>
                    <div className="flex gap-2">
                        <h3 className="font-bold text-base">Email: </h3>
                        <p className="text-base">{deliveryDriver.driver_email}</p>
                    </div>
                    <div className="flex gap-2">
                        <h3 className="font-bold text-base">Tel number: </h3>
                        <p className="text-base">{deliveryDriver.tel_number}</p>
                    </div>
                </div>
            }
            <FloatLabel className="w-full md:w-14rem mt-8">
                <Dropdown inputId="delivery-driver"
                    value={deliveryDriver} onChange={(e) => setDeliveryDriver(e.value)} options={deliveryDrivers} optionLabel="first_name" className={`${styles.myCustomDropDown} w-full`} />
                <label htmlFor="delivery-driver">Change delivery driver</label>
            </FloatLabel>
            <div className="flex justify-between mt-4">
                <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
                <ButtonCustomPrime text="Change delivery driver" typeButton="NORMAL" onClick={changeDriver} />
            </div>
        </div>
    );
}
