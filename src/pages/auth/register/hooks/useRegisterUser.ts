import { useState } from "react";
import { AlertProps } from "../../../../interfaces/message.interface";
import { registerUserService } from "../services/register.service";
import { RegisterUserResponse } from "../../interfaces/authUser.interface";
import { getAlertByMessage } from "../../../../services/components/alert.service";

export function useRegisterUser() {
    const [alert, setAlert] = useState<AlertProps>({
        severity: undefined,
        text: '',
        title: '',
        icon: ''
    });
    const registerUser = async ({ first_name, last_name, password, email }: {first_name:string, last_name:string , password: string, email: string }) => {
        const registerResponse: RegisterUserResponse = await registerUserService({ password, email, first_name, last_name });
        const newAlert = getAlertByMessage(registerResponse.message);
        setAlert(newAlert);
    }
    return {
        registerUser,
        alert
    }
}