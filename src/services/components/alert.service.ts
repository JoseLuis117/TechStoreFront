import { AlertProps } from "../../interfaces/message.interface";

export function getAlertByMessage(message: string): AlertProps {
    switch (message) {
        case "We have resent you a verification email":
            return {
                severity: 'info',
                text: message,
                title: 'Verify',
                icon: 'pi pi-envelope'
            };
        case "We have sent you a verification email":
            return {
                severity: 'warn',
                text: message,
                title: 'Verify',
                icon: 'pi pi-envelope'
            };
        case "Email is already taken":
            return {
                severity: 'error',
                text: message,
                title: 'Error',
                icon: 'pi pi-times-circle'
            };
        case "Invalid token":
            return {
                severity: 'error',
                text: message,
                title: 'Error',
                icon: 'pi pi-times-circle'
            }
        case "Account verified":
            return {
                severity: 'success',
                text: message,
                title: 'Welcome',
                icon: 'pi pi-check-circle'
            }
        case "Email is not registered":
            return {
                severity: 'error',
                text: message,
                title: 'Error',
                icon: 'pi pi-times-circle'
            }
        case "Account is not verified":
            return {
                severity: 'error',
                text: message,
                title: 'Error',
                icon: 'pi pi-times-circle'
            }
        case "Incorrect password":
            return {
                severity: 'error',
                text: message,
                title: 'Error',
                icon: 'pi pi-times-circle'
            }
        default:
            return {
                severity: undefined,
                text: '',
                title: '',
                icon: ''
            };
    }
}
