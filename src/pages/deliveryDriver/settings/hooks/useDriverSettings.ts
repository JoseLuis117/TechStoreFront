import { useContext, useState } from "react";
import { toastContext } from "../../../../contexts/toastContext";
import { useDispatch, useSelector } from "react-redux";
import { clearAccount, updateAccessToken } from "../../../../redux/slices/driverSlice";
import { changePasswordService } from "../services/ChangePasswordService";
import { RootState } from "../../../../redux/store";
import { confirmDialog } from "primereact/confirmdialog";
import { deleteAccountService } from "../services/DeleteAccountService";
import { useNavigate } from "react-router-dom";

export function useDriverSettings() {
    const { accessToken: token, deliveryDriver } = useSelector((state: RootState) => state.driverReducer);
    const [error, setError] = useState<string>();
    const { toastBottomRight } = useContext(toastContext)!;
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const changePassword = async ({ password, confirmPassword }: { password: string, confirmPassword: string }) => {
        if (password !== confirmPassword) {
            setError("The password should match")
            return;
        } else if (password.length < 6) {
            setError("The password should have min 6 characters")
            return;
        }
        const { status, message, accessToken } = await changePasswordService({ token, newPassword: password })
        if (!accessToken) {
            toastBottomRight.current!.show({ severity: status === 200 ? 'success' : 'error', summary: message, life: 1500 });
        } else {
            dispatch(updateAccessToken(accessToken));
            toastBottomRight.current!.show({ severity: 'error', summary: 'Error, try again', life: 1500 });
        }
    }
    const deleteAccount = async () => {
        const { status, message, accessToken } = await deleteAccountService({ token })
        if (!accessToken) {
            toastBottomRight.current!.show({ severity: status === 200 ? 'success' : 'error', summary: message, life: 1500 });
            dispatch(clearAccount())
            navigate("/auth/login")
        } else {
            dispatch(updateAccessToken(accessToken));
            toastBottomRight.current!.show({ severity: 'error', summary: 'Error, try again', life: 1500 });
        }
    }
    const confirmDeleteDialog = () => {
        confirmDialog({
            message: 'Are you sure you want to delete your account? This action is irreversible, and all your data will be permanently lost.',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
        });
    };
    return {
        changePassword,
        confirmDeleteDialog,
        deleteAccount,
        error
    }
}