import { ButtonCustomPrime } from "../../../../components/buttons/ButtonCustomPrime"
import { Customer } from "../../../../interfaces/deliveryDriverOrders.interface"

export const CustomerDetails = ({ customer, closeModal }: { customer: Customer, closeModal:()=>void }) => {
    
    return (
        <div className="p-12">
            <h2 className='mb-8'>Customer Information</h2>
            <div className="flex flex-col gap-4">
                <p>First name: {customer.first_name}</p>
                <p>Last name: {customer.last_name}</p>
                <p>Tel number: {customer.tel_number}</p>
                <div className="flex justify-between mt-4">
                    <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
                </div>
            </div>
        </div>
    )
}
