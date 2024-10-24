import { InputText } from "primereact/inputtext";
import { useUser } from "../../../hooks/useUser/useUser"
import { ButtonCustomPrime } from "../../../components/buttons/ButtonCustomPrime";
import { useParams } from "react-router-dom";
import { Message } from "primereact/message";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { updateCustomer } from "../../../redux/slices/customerSlice";
import { useState } from "react";
type Inputs = {
    firstname: string,
    lastname: string,
    delivery_address: string,
    email: string,
    tel_number: string
}
export const EditUser = () => {
    const { user } = useUser();
    const { message } = useParams();
    const { accessToken } = useSelector((state: RootState) => state.userReducer);
    const [statusUpdated, setStatusUpdated] = useState<{ message: string, severity: "success" | "error" | "warn" | "info" | "secondary" | "contrast" | undefined }>();
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Inputs>({
        defaultValues: {
            email: user.customer_email,
            firstname: user.first_name,
            lastname: user.last_name,
            delivery_address: user.delivery_address,
            tel_number: user.tel_number,
        },
    })

    const onSubmit: SubmitHandler<Inputs> = async (userData) => {
        const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
        const res = await fetch(`${apiUrl}/api/customer`, {
            method: 'PUT',
            body: JSON.stringify(userData),
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        })
        const data = await res.json();
        if (data.status === 200) {
            dispatch(updateCustomer(data.customer));
        }
        setStatusUpdated({ message: data.message, severity: data.status === 200 ? "success" : "error" })

    }
    return (
        <form className="p-4 px-8" onSubmit={handleSubmit(onSubmit)}>
            {message &&
                <Message severity={statusUpdated?statusUpdated.severity:"warn"} text={statusUpdated ? statusUpdated.message : message} />
            }
            <h2 className="text-2xl font-semibold tracking-wide my-6">My details</h2>
            <div className="border-x-0 border-t-0 border-solid border-b-[1px] py-1 border-gray-300 mb-4">
                <h3 className="font-medium mb-4">Personal Information</h3>
            </div>
            <div className="flex gap-8">
                <div className="mt-2">
                    <p className="max-w-[370px] text-gray-500 tracking-wider">
                        Your personal information is safeguarded with the highest security standards.
                        We ensure that all data is handled with strict confidentiality and is never shared without your consent.
                    </p>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex gap-4">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="firstName">First Name</label>
                            <InputText {...register('firstname')} id="firstName" placeholder="Your firstname" className="min-w-[250px]" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="lastName">Last Name</label>
                            <InputText {...register('lastname')} id="lastName" placeholder="Your lastname" className="min-w-[250px]" />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="delivery_address">Delivery Address</label>
                            <InputText {...register('delivery_address', { required: { value: true, message: "Address is required" } })} id="delivery_address" placeholder="Your adress" className="min-w-[250px]" />
                            {errors.delivery_address && <p className="bg-red-500 text-white p-2">{errors.delivery_address.message}</p>}
                        </div>
                    </div>

                </div>
            </div>
            <div className="border-x-0 border-t-0 border-solid border-b-[1px] py-1 border-gray-300 mt-12">
                <h3 className="font-medium mb-4">Contact</h3>
            </div>
            <div className="flex gap-8 mt-8">
                <div className="mt-2">
                    <p className="max-w-[370px] text-gray-500 tracking-wider">
                        Your personal information is safeguarded with the highest security standards.
                        We ensure that all data is handled with strict confidentiality and is never shared without your consent.
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="tel_number">Phone number</label>
                        <InputText {...register('tel_number', { pattern: { value: /^\d{0,10}$/, message: "The phone number must contain only numbers and have a maximum of 10 digits" } })} id="tel_number" placeholder="Your phone number" className="min-w-[250px]" />
                        {errors.tel_number && <p className="bg-red-500 text-white p-2">{errors.tel_number.message}</p>}
                    </div>
                </div>
            </div>
            <div className="w-full flex justify-end">
                <ButtonCustomPrime typeButton="NORMAL" text="Save all" className="px-4" />
            </div>
        </form>
    )
}
