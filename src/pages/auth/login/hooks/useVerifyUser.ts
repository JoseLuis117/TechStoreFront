import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { AlertProps } from "../../../../interfaces/message.interface";
import { verifyAccount } from "../services/verifyAccount.service";
import { getAlertByMessage } from "../../../../services/components/alert.service";
import { LoginResponse, VerifyResponse } from "../../interfaces/authUser.interface";
import { Login } from "../services/login.service";
import { useDispatch } from "react-redux";
import { saveLoginState } from "../../../../redux/slices/customerSlice";

export function useVerifyUser() {
    const dispatch = useDispatch();

    const [alert, setAlert] = useState<AlertProps>({
        severity: undefined,
        text: '',
        title: '',
        icon: ''
    });
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    useEffect(() => {
        const endpointParam = searchParams.get('url');
        
        let endpoint: string = '';
        if (endpointParam) {
            endpoint = decodeURIComponent(endpointParam);
            console.log(endpoint);
        }
        async function verify() {
            if (token && endpoint) {
                const verifyAccountResponse: VerifyResponse = await verifyAccount({ token, endpoint });
                const newAlert = getAlertByMessage(verifyAccountResponse.message);
                setAlert(newAlert)
            }
        }
        verify().then();
    }, [token])
    async function loginUser({ email, password }: { email: string, password: string }): Promise<boolean> {
        const loginResponse: LoginResponse = await Login({ email, password })
        if (loginResponse.status === 400) {
            const newAlert = getAlertByMessage(loginResponse.message);
            setAlert(newAlert);
            return false;
        }
        dispatch(saveLoginState({ accessToken: loginResponse.accessToken, customer: loginResponse.customer }));
        return true;
    }
    return {
        alert,
        loginUser
    }
}