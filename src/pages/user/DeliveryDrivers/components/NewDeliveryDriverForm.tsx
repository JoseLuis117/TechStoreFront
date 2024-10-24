import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { SubmitHandler, useForm } from "react-hook-form";
import { InputText } from "primereact/inputtext";
import { RootState } from "../../../../redux/store";
import { ButtonCustomPrime } from "../../../../components/buttons/ButtonCustomPrime";
type Inputs = {
    first_name: string,
    last_name: string,
    driver_email: string,
    driver_password: string,
    tel_number: string,
}
export const NewDeliveryDriverForm = ({ closeModal, newDeliveryDriver }: { closeModal: () => void, newDeliveryDriver:()=>void }) => {
    const { accessToken, customer } = useSelector((state: RootState) => state.userReducer);
    /* const [message, setMessage] = useState<string|null>(null); */
    const navigate = useNavigate();
    if (customer.role_id !== 1) {
        navigate("/user")
    }
    const dispatch = useDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Inputs>({
        defaultValues: {
            driver_email: '',
            first_name: '',
            last_name: '',
            driver_password: '',
            tel_number: '',
        },
    });

    const onSubmit: SubmitHandler<Inputs> = async (userData) => {
        const apiUrl = import.meta.env.VITE_CONFIRMATION_DOMAIN;
        const response = await fetch(`${apiUrl}/api/admin/delivery-driver`, {
            method: 'POST',
            body: JSON.stringify(userData),
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        })
        const newDeliveryDriverResponse = await response.json();
        if(newDeliveryDriverResponse.status === 200){
            newDeliveryDriver();
            closeModal();
        }
        /* setMessage(newDeliveryDriverResponse.message); */
    }
    return (
        <form className="p-4 px-8" onSubmit={handleSubmit(onSubmit)}>
            <h2 className="text-2xl font-semibold tracking-wide my-6">Add Delivery Driver</h2>
            {/* {message &&
                <Message severity="warn" text={message} />
            } */}
            <div className="border-x-0 border-t-0 border-solid border-b-[1px] py-1 border-gray-300 mb-4">
                <h3 className="font-medium mb-4">Personal Information</h3>
            </div>

            <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="first_name">First Name</label>
                        <InputText {...register('first_name', { required: "First name is required" })} id="first_name" placeholder="Driver's first name" className="min-w-[250px]" />
                        {errors.first_name && <p className="bg-red-500 text-white p-2">{errors.first_name.message}</p>}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="last_name">Last Name</label>
                        <InputText {...register('last_name', { required: "Last name is required" })} id="last_name" placeholder="Driver's last name" className="min-w-[250px]" />
                        {errors.last_name && <p className="bg-red-500 text-white p-2">{errors.last_name.message}</p>}
                    </div>

                </div>

                <div className="flex gap-4">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="driver_password">Password</label>
                        <InputText type="password" {...register('driver_password', { required: { value: true, message: "Password is required" }, minLength: { value: 6, message: "Password should have at least 6 characters" } })} id="driver_password" placeholder="Driver's password" className="min-w-[250px]" />
                        {errors.driver_password && <p className="bg-red-500 text-white p-2">{errors.driver_password.message}</p>}
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="tel_number">Phone Number</label>
                        <InputText {...register('tel_number', { required: "Phone number is required", maxLength: { value: 10, message: "Should have 10 digits" }, minLength: { value: 10, message: "Should have 10 digits" } })} id="tel_number" placeholder="Driver's phone number" className="min-w-[250px]" />
                        {errors.tel_number && <p className="bg-red-500 text-white p-2">{errors.tel_number.message}</p>}
                    </div>
                </div>
                <div className="flex">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="driver_email">Email</label>
                        <InputText {...register('driver_email', {
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: "Email invalid"
                            },
                            required: {
                                value: true,
                                message: 'Email is required'
                            }
                        })} id="driver_email" placeholder="Driver's email" className="min-w-[250px]" />
                        {errors.driver_email && <p className="bg-red-500 text-white p-2">{errors.driver_email.message}</p>}
                    </div>
                </div>
            </div>

            <div className="w-full flex justify-between mt-8">
                <ButtonCustomPrime typeButton="OUTLINED" text="Close" className="px-4" severity="danger" type="button" onClick={() => closeModal()} />
                <ButtonCustomPrime typeButton="NORMAL" text="Save Driver" className="px-4" />
            </div>
        </form>
    )
}
