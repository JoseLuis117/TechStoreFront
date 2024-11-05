import { DriverLoginForm } from "./components/DriverLoginForm"

export const DeliveryDriverLogin = () => {
    return (
        <div className="flex flex-col gap-8 justify-between h-full items-center py-12">
            <h1>Login Delivery Driver</h1>
            <DriverLoginForm />
            <footer>
                <p className="font-light text-sm text-gray-400">&copy; {new Date().getFullYear()} All Rights Reserved</p>
                <p className="font-light text-sm text-gray-400 text-center">Privacy and terms</p>
            </footer>
        </div>
    )
}
