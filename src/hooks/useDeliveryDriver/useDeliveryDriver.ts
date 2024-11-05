import { useDispatch, useSelector } from "react-redux";
import { useContext,  useState } from "react";
import { RootState } from "../../redux/store";
import { updateAccessToken } from "../../redux/slices/driverSlice";
import { toastContext } from "../../contexts/toastContext";
import { useNavigate } from "react-router-dom";
import { changePasswordService } from "../../pages/user/UserSettings/services/changePassword";
import { deleteAccountService } from "../../pages/user/UserSettings/services/deleteAccount";
import { clearAccount } from "../../redux/slices/customerSlice";
import { confirmDialog } from "primereact/confirmdialog";

export function useDriver() {
    const { accessToken: token, customer: user } = useSelector((state: RootState) => state.userReducer);
    const [error, setError] = useState<string>();
    const { toastBottomRight } = useContext(toastContext)!;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const changePassword = async ({ password, confirmPassword }: { password: string, confirmPassword: string }) => {
        if (password !== confirmPassword) {
            setError("The password should match")
            return;
        } else if (password.length < 6) {
            setError("The password should have min 6 characters")
            return;
        }
        const { status, message, accessToken } = await changePasswordService({ id_customer: user.id_customer, token, newPassword: password })
        if (!accessToken) {
            toastBottomRight.current!.show({ severity: status === 200 ? 'success' : 'error', summary: message, life: 1500 });
        } else {
            dispatch(updateAccessToken(accessToken));
            toastBottomRight.current!.show({ severity: 'error', summary: 'Error, try again', life: 1500 });
        }
    }
    const deleteAccount = async () => {
        const { status, message, accessToken } = await deleteAccountService({ id_customer: user.id_customer, token })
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
        user,
        accessToken: token,
        changePassword,
        deleteAccount,
        confirmDeleteDialog,
        error
    }

}