import { InputText } from "primereact/inputtext";
import { useUser } from "../../../hooks/useUser/useUser";
import { ButtonCustomPrime } from "../../../components/buttons/ButtonCustomPrime";
import { ConfirmDialog } from "primereact/confirmdialog";
import { useState } from "react";
import { useDriverSettings } from "./hooks/useDriverSettings";

export const DriverSettings = () => {
    const { confirmDeleteDialog, changePassword, error, deleteAccount } = useDriverSettings();
    const [newPassword, setNewPassowrd] = useState({ password: '', confirmPassword: '' })

    return (
        <div className="p-4 px-8">
            <ConfirmDialog accept={deleteAccount} />

            <h2 className="text-2xl font-semibold tracking-wide my-6">Settings</h2>
            <div className="border-x-0 border-t-0 border-solid border-b-[1px] py-1 border-gray-300 mb-4">
                <h3 className="font-medium mb-4">Change password</h3>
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
                            <label htmlFor="newPassword">New password</label>
                            <InputText id="newPassword" placeholder="Your new password" className="min-w-[250px]" onChange={(e) => setNewPassowrd(pass => ({ ...pass, ['password']: e.target.value }))} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="repeatPassword">Repeat your password</label>
                            <InputText id="repeatPassword" placeholder="Repeat your password" className="min-w-[250px]" name="repeatPassword" onChange={(e) => setNewPassowrd(pass => ({ ...pass, ['confirmPassword']: e.target.value }))} />
                        </div>
                    </div>
                    {error &&
                        <p className="bg-red-500 py-2 text-center text-white">{error}</p>
                    }
                </div>
            </div>
            <div className="flex justify-between mt-4">
                <ButtonCustomPrime onClick={confirmDeleteDialog} typeButton="OUTLINED" text="Delete account" severity="danger" className="px-4" />
                <ButtonCustomPrime typeButton="NORMAL" text="Save" className="px-4" onClick={() => changePassword({ ...newPassword })} />
            </div>
        </div>
    )
}
