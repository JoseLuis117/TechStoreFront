import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { Link } from 'react-router-dom';

import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'


import { RegisterInputs } from '../../../../interfaces/message.interface';
import { useRegisterUser } from '../hooks/useRegisterUser';
import Message from '../../../../components/messages/Message';
import styles from '../../password.module.css';

export const RegisterForm = () => {
    const { alert, registerUser } = useRegisterUser();
    const { register, handleSubmit, control, formState: { errors }, } = useForm<RegisterInputs>(
        {
            defaultValues: {
                first_name:"",
                last_name:"",
                email: "",
                password: "",
            },
        })

    const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
        const { email, password, first_name, last_name } = data;
        console.log(data);
        registerUser({ first_name, last_name, password, email });
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 items-center justify-center w-full">
            {alert.severity &&
                <Message messagesProps={alert} />
            }
            <div className="flex flex-col gap-2 max-w-[300px] w-full">
                <label htmlFor="username" className="font-medium">First name</label>
                <InputText {...register("first_name", { required: "First name is required" })} id="first_name" aria-describedby="first_name-help" className="w-full rounded-2xl" />
                {errors.first_name &&
                    <p className={`bg-red-600 text-white py-1 text-center text-sm rounded-xl`}>{errors.first_name.message}</p>
                }
            </div>
            <div className="flex flex-col gap-2 max-w-[300px] w-full">
                <label htmlFor="username" className="font-medium">Last name</label>
                <InputText {...register("last_name", { required: "Last name is required" })} id="last_name" aria-describedby="last_name-help" className="w-full rounded-2xl" />
                {errors.last_name &&
                    <p className={`bg-red-600 text-white py-1 text-center text-sm rounded-xl`}>{errors.last_name.message}</p>
                }
            </div>
            <div className="flex flex-col gap-2 max-w-[300px] w-full">
                <label htmlFor="email" className="font-medium">Email</label>
                <InputText {...register("email", {
                    pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Email invalid"
                    },
                    required: {
                        value: true,
                        message: 'Email is required'
                    }
                })}
                    id="email" aria-describedby="email-help" className="w-full rounded-2xl" />
                {errors.email &&
                    <p className={`bg-red-600 text-white py-1 text-center text-sm rounded-xl`}>{errors.email.message}</p>
                }

            </div>
            <div className="flex flex-col gap-2 max-w-[300px] w-full">
                <label htmlFor="password" className="font-medium">Password</label>
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Password {...field} feedback={false} inputRef={field.ref} toggleMask className={`w-full rounded-2xl ${styles.customInputPassword}`} />
                    )}
                    rules={{
                        minLength: {
                            value: 6,
                            message: 'Password should have at least 6 characters'
                        },
                        required: {
                            value: true,
                            message: 'Password is required'
                        }
                    }}
                />
                {errors.password &&
                    <p className={`bg-red-600 text-white py-1 text-center text-sm rounded-xl`}>{errors.password.message}</p>
                }
            </div>

            <Button label="Sign Up" className="max-w-[300px] w-full rounded-2xl" />
            <Link to={'/auth/login'}>
                Do you already have an account?
            </Link>
        </form>
    )
}
