import { useState } from "react";
import { Customer, Order } from "../../../../../interfaces/orders.interface"
import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime";

export const CustomerDetails = ({ order, closeModal }: { order: Order, closeModal: () => void }) => {
    const [customerDetails, setCustomerDetails] = useState<Customer>(order.customer);
    return (
        <div className="p-12">
            <h2 className='mb-8'>Driver Information</h2>
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <h3 className="font-bold text-base">ID: </h3>
                    <p className="text-base">{customerDetails.id_customer}</p>
                </div>
                <div className="flex gap-2">
                    <h3 className="font-bold text-base">Name: </h3>
                    <p className="text-base">{customerDetails.first_name?.concat(' ').concat(customerDetails.last_name?customerDetails.last_name:'')}</p>
                </div>
                <div className="flex gap-2">
                    <h3 className="font-bold text-base">Email: </h3>
                    <p className="text-base">{customerDetails.customer_email}</p>
                </div>
                <div className="flex gap-2">
                    <h3 className="font-bold text-base">Tel number: </h3>
                    <p className="text-base">{customerDetails.tel_number}</p>
                </div>
                <div className="flex gap-2">
                    <h3 className="font-bold text-base">Address: </h3>
                    <p className="text-base">{customerDetails.delivery_address}</p>
                </div>
                <div className="flex justify-between mt-4">
                    <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
                </div>
            </div>
        </div>
    )
}
