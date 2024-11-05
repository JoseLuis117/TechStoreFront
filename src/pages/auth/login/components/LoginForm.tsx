import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'

import { Link, useNavigate } from 'react-router-dom';
import styles from '../../password.module.css';
import { useVerifyUser } from '../hooks/useVerifyUser';
import Message from '../../../../components/messages/Message';

type Inputs = {
    email: string
    password: string
}

export const LoginForm = () => {
    const { alert, loginUser } = useVerifyUser();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<Inputs>({
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit: SubmitHandler<Inputs> = async ({ email, password }) => {
        const loginSuccess = await loginUser({ email, password });
        if (loginSuccess) {
            navigate("/user");
        }
    }
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 items-center justify-center w-full">
            {alert.severity &&
                <Message messagesProps={alert} />
            }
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
            <Link to={'/auth/register'}>
                You still don't have an account?
            </Link>            
            <Link to={'/auth/loginDriver'}>
                Do you work with us?
            </Link>
        </form>
    )
}
